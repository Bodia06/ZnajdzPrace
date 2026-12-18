import { sql } from 'drizzle-orm'
import { boolean, date, doublePrecision, index, integer, jsonb, pgEnum, pgTable, primaryKey, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core'

export const userRole = pgEnum('user_role', ['candidate', 'employer'])

export const users = pgTable(
	'users',
	{
		id: uuid().defaultRandom().primaryKey(),
		email: text().notNull(),
		passwordHash: text('password_hash').notNull(),
		role: userRole().notNull(),
		firstName: text('first_name'),
		lastName: text('last_name'),
		companyName: text('company_name'),
		nip: text(),
		companyDescription: text('company_description'),
		companyWebsite: text('company_website'),
		logoKey: text('logo_key'),
		logoUpdatedAt: timestamp('logo_updated_at', { withTimezone: true }),
		tokensValidAfter: timestamp('tokens_valid_after', { withTimezone: true }),
		createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
	},
	(table) => [uniqueIndex('users_email_unique').on(sql`lower(${table.email})`)]
)

export const revokedTokens = pgTable(
	'revoked_tokens',
	{
		jti: uuid().primaryKey(),
		expiresAt: timestamp('expires_at', { withTimezone: true }).notNull()
	},
	(table) => [index('revoked_tokens_expires_at_idx').on(table.expiresAt)]
)

export type OfferSkill = { name: string; required: boolean; years?: number }

export const offers = pgTable('offers', {
	id: uuid().defaultRandom().primaryKey(),
	ownerId: uuid('owner_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
	title: text().notNull(),
	company: text().notNull(),
	description: text().notNull(),
	requirements: text().notNull(),
	location: text().notNull(),
	address: text(),
	latitude: doublePrecision(),
	longitude: doublePrecision(),
	contracts: text().array().notNull().default([]),
	mode: text(),
	levels: text().array().notNull().default([]),
	salaryContract: text('salary_contract'),
	workload: text(),
	salaryFrom: integer('salary_from'),
	salaryTo: integer('salary_to'),
	validUntil: date('valid_until'),
	tags: text().array().notNull().default([]),
	duties: text().array().notNull().default([]),
	benefits: text().array().notNull().default([]),
	recruitment: text().array().notNull().default([]),
	skills: jsonb().$type<OfferSkill[]>().notNull().default([]),
	hidden: boolean().notNull().default(false),
	createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
}, (table) => [
	index('offers_owner_created_idx').on(table.ownerId, table.createdAt),
	index('offers_visible_created_idx')
		.on(table.createdAt, table.id)
		.where(sql`${table.hidden} = false`)
])

export const applications = pgTable(
	'applications',
	{
		id: uuid().defaultRandom().primaryKey(),
		candidateId: uuid('candidate_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
		employerId: uuid('employer_id').references(() => users.id, { onDelete: 'set null' }),
		offerId: uuid('offer_id').references(() => offers.id, { onDelete: 'set null' }),
		offerTitle: text('offer_title').notNull(),
		companyName: text('company_name').notNull(),
		cvKey: text('cv_key').notNull(),
		createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
	},
	(table) => [
		index('applications_candidate_created_idx').on(table.candidateId, table.createdAt),
		index('applications_employer_created_idx').on(table.employerId, table.createdAt),
		index('applications_offer_idx').on(table.offerId)
	]
)

export const conversations = pgTable(
	'conversations',
	{
		id: uuid().defaultRandom().primaryKey(),
		applicationId: uuid('application_id').notNull().references(() => applications.id, { onDelete: 'cascade' }),
		employerId: uuid('employer_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
		candidateId: uuid('candidate_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
		createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
		lastMessageAt: timestamp('last_message_at', { withTimezone: true }).defaultNow().notNull(),
		employerReadAt: timestamp('employer_read_at', { withTimezone: true }),
		candidateReadAt: timestamp('candidate_read_at', { withTimezone: true })
	},
	(table) => [
		uniqueIndex('conversations_application_unique').on(table.applicationId),
		index('conversations_employer_activity_idx').on(table.employerId, table.lastMessageAt),
		index('conversations_candidate_activity_idx').on(table.candidateId, table.lastMessageAt)
	]
)

export const messages = pgTable(
	'messages',
	{
		id: uuid().defaultRandom().primaryKey(),
		conversationId: uuid('conversation_id').notNull().references(() => conversations.id, { onDelete: 'cascade' }),
		senderId: uuid('sender_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
		body: text().notNull(),
		createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
	},
	(table) => [index('messages_conversation_created_idx').on(table.conversationId, table.createdAt)]
)

export const favorites = pgTable(
	'favorites',
	{
		userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
		offerId: uuid('offer_id').notNull().references(() => offers.id, { onDelete: 'cascade' }),
		createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
	},
	(table) => [
		primaryKey({ columns: [table.userId, table.offerId] }),
		index('favorites_user_created_idx').on(table.userId, table.createdAt),
		index('favorites_offer_idx').on(table.offerId)
	]
)
