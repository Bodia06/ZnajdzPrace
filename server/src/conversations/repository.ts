import { and, count, desc, eq, gt, inArray, isNull, lt, ne, or, sql } from 'drizzle-orm'
import { db } from '../db/index.js'
import { applications, conversations, messages, users } from '../db/schema.js'
import { isOnline } from './presence.js'

const MAX_CONVERSATIONS = 200
const MAX_MESSAGES = 500

export type Participants = { employerId: string; candidateId: string }

type MessageRow = typeof messages.$inferSelect

const isParticipant = (userId: string) =>
	or(eq(conversations.employerId, userId), eq(conversations.candidateId, userId))

function toMessage(row: MessageRow, viewerId: string, counterpartReadAt: Date | null) {
	const own = row.senderId === viewerId
	return {
		id: row.id,
		body: row.body,
		createdAt: row.createdAt.toISOString(),
		own,
		read: own && counterpartReadAt !== null && row.createdAt <= counterpartReadAt
	}
}

function selectConversations() {
	return db
		.select({
			id: conversations.id,
			employerId: conversations.employerId,
			candidateId: conversations.candidateId,
			employerReadAt: conversations.employerReadAt,
			candidateReadAt: conversations.candidateReadAt,
			lastMessageAt: conversations.lastMessageAt,
			offerTitle: applications.offerTitle,
			companyName: applications.companyName,
			candidateFirstName: users.firstName,
			candidateLastName: users.lastName,
			candidateEmail: users.email
		})
		.from(conversations)
		.innerJoin(applications, eq(applications.id, conversations.applicationId))
		.innerJoin(users, eq(users.id, conversations.candidateId))
		.$dynamic()
}

type ConversationRow = Awaited<ReturnType<typeof selectConversations>>[number]

function counterpartName(row: ConversationRow, viewerId: string) {
	if (row.employerId !== viewerId) return row.companyName
	return [row.candidateFirstName, row.candidateLastName].filter(Boolean).join(' ') || row.candidateEmail
}

async function countUnread(ids: string[], viewerId: string) {
	const readAt = sql`case when ${conversations.employerId} = ${viewerId} then ${conversations.employerReadAt} else ${conversations.candidateReadAt} end`

	const rows = await db
		.select({ id: messages.conversationId, unread: count() })
		.from(messages)
		.innerJoin(conversations, eq(conversations.id, messages.conversationId))
		.where(
			and(
				inArray(messages.conversationId, ids),
				ne(messages.senderId, viewerId),
				or(sql`${readAt} is null`, gt(messages.createdAt, readAt))
			)
		)
		.groupBy(messages.conversationId)

	return new Map(rows.map((row) => [row.id, row.unread]))
}

async function withActivity(rows: ConversationRow[], viewerId: string) {
	if (rows.length === 0) return []

	const ids = rows.map((row) => row.id)
	const [latest, unread] = await Promise.all([
		db
			.selectDistinctOn([messages.conversationId])
			.from(messages)
			.where(inArray(messages.conversationId, ids))
			.orderBy(messages.conversationId, desc(messages.createdAt)),
		countUnread(ids, viewerId)
	])
	const byConversation = new Map(latest.map((message) => [message.conversationId, message]))

	return rows.map((row) => {
		const last = byConversation.get(row.id)
		const isEmployer = row.employerId === viewerId
		return {
			id: row.id,
			name: counterpartName(row, viewerId),
			offerTitle: row.offerTitle,
			online: isOnline(isEmployer ? row.candidateId : row.employerId),
			unread: unread.get(row.id) ?? 0,
			lastMessageAt: row.lastMessageAt.toISOString(),
			lastMessage: last
				? toMessage(last, viewerId, isEmployer ? row.candidateReadAt : row.employerReadAt)
				: null
		}
	})
}

export async function listConversations(userId: string) {
	const rows = await selectConversations()
		.where(isParticipant(userId))
		.orderBy(desc(conversations.lastMessageAt))
		.limit(MAX_CONVERSATIONS)

	return withActivity(rows, userId)
}

export async function findConversation(id: string, userId: string) {
	const rows = await selectConversations().where(and(eq(conversations.id, id), isParticipant(userId)))
	const [conversation] = await withActivity(rows, userId)
	return conversation ?? null
}

export async function findParticipants(id: string, userId: string): Promise<Participants | null> {
	const [row] = await db
		.select({ employerId: conversations.employerId, candidateId: conversations.candidateId })
		.from(conversations)
		.where(and(eq(conversations.id, id), isParticipant(userId)))

	return row ?? null
}

export async function listPartnerIds(userId: string) {
	const rows = await db
		.select({ employerId: conversations.employerId, candidateId: conversations.candidateId })
		.from(conversations)
		.where(isParticipant(userId))

	return [...new Set(rows.map((row) => (row.employerId === userId ? row.candidateId : row.employerId)))]
}

export async function openConversation(applicationId: string, employerId: string) {
	const [application] = await db
		.select({ candidateId: applications.candidateId })
		.from(applications)
		.where(and(eq(applications.id, applicationId), eq(applications.employerId, employerId)))
	if (!application) return null

	const [created] = await db
		.insert(conversations)
		.values({ applicationId, employerId, candidateId: application.candidateId })
		.onConflictDoNothing({ target: conversations.applicationId })
		.returning({ id: conversations.id })
	if (created) {
		return { id: created.id, created: true, participants: { employerId, candidateId: application.candidateId } }
	}

	const [existing] = await db
		.select({ id: conversations.id })
		.from(conversations)
		.where(and(eq(conversations.applicationId, applicationId), eq(conversations.employerId, employerId)))
	if (!existing) return null

	return { id: existing.id, created: false, participants: { employerId, candidateId: application.candidateId } }
}

export async function listMessages(conversationId: string, viewerId: string) {
	const [[conversation], rows] = await Promise.all([
		db
			.select({
				employerId: conversations.employerId,
				employerReadAt: conversations.employerReadAt,
				candidateReadAt: conversations.candidateReadAt
			})
			.from(conversations)
			.where(eq(conversations.id, conversationId)),
		db
			.select()
			.from(messages)
			.where(eq(messages.conversationId, conversationId))
			.orderBy(desc(messages.createdAt), desc(messages.id))
			.limit(MAX_MESSAGES)
	])
	if (!conversation) return []

	const counterpartReadAt =
		conversation.employerId === viewerId ? conversation.candidateReadAt : conversation.employerReadAt

	return rows.reverse().map((row) => toMessage(row, viewerId, counterpartReadAt))
}

export async function addMessage(conversationId: string, senderId: string, body: string) {
	return db.transaction(async (tx) => {
		const [message] = await tx
			.insert(messages)
			.values({ conversationId, senderId, body })
			.returning()
		await tx
			.update(conversations)
			.set({ lastMessageAt: sql`now()` })
			.where(eq(conversations.id, conversationId))

		return toMessage(message, senderId, null)
	})
}

export async function markRead(
	conversationId: string,
	messageId: string,
	{ employerId }: Participants,
	viewerId: string
) {
	const isEmployer = employerId === viewerId
	const column = isEmployer ? conversations.employerReadAt : conversations.candidateReadAt
	const seenAt = sql`(select ${messages.createdAt} from ${messages} where ${messages.id} = ${messageId} and ${messages.conversationId} = ${conversationId})`

	const updated = await db
		.update(conversations)
		.set(isEmployer ? { employerReadAt: seenAt } : { candidateReadAt: seenAt })
		.where(
			and(
				eq(conversations.id, conversationId),
				sql`${seenAt} is not null`,
				or(isNull(column), lt(column, seenAt))
			)
		)
		.returning({ id: conversations.id })

	return updated.length > 0
}
