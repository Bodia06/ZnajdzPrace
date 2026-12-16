import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { requireAllowedOrigin } from '../auth/origin.js'
import { requireUser, type AuthEnv } from '../auth/require-role.js'
import {
	addMessage,
	findConversation,
	findParticipants,
	listConversations,
	listMessages,
	markRead,
	openConversation,
	type Participants
} from '../conversations/repository.js'
import { issueTicket } from '../conversations/tickets.js'
import { CONVERSATIONS_CHANGED, events } from '../events.js'
import {
	conversationParamsSchema,
	markReadSchema,
	sendMessageSchema,
	startConversationSchema
} from '../schemas/conversations.js'

function notifyParticipants({ employerId, candidateId }: Participants) {
	events.emit(CONVERSATIONS_CHANGED, employerId)
	events.emit(CONVERSATIONS_CHANGED, candidateId)
}

const validateId = validator('param', conversationParamsSchema, (result, c) => {
	if (!result.success) return c.json({ error: 'Invalid conversation id' }, 400)
})

export const conversationsRoutes = new Hono<AuthEnv>()

conversationsRoutes.use('*', requireAllowedOrigin, requireUser)

conversationsRoutes.get(
	'/',
	describeRoute({
		summary: 'List the signed-in user’s conversations',
		responses: {
			200: { description: 'Conversations with their last message, most recently active first.' },
			401: { description: 'No valid session.' }
		}
	}),
	async (c) => c.json(await listConversations(c.get('userId')))
)

conversationsRoutes.post(
	'/socket-ticket',
	describeRoute({
		summary: 'Issue a single-use ticket for the conversations WebSocket',
		description:
			'Connect to `/conversations/socket` and send `{"ticket": "..."}` as the first message. The server pushes `conversations-changed`; clients should refetch.',
		responses: {
			201: { description: 'A ticket valid for 30 seconds.' },
			401: { description: 'No valid session.' }
		}
	}),
	(c) => c.json({ ticket: issueTicket(c.get('userId')) }, 201)
)

conversationsRoutes.post(
	'/',
	describeRoute({
		summary: 'Open the conversation for a received application',
		description: 'Idempotent: there is at most one conversation per application.',
		responses: {
			200: { description: 'The existing conversation id.' },
			201: { description: 'The new conversation id.' },
			400: { description: 'Invalid application id.' },
			401: { description: 'No valid session.' },
			403: { description: 'Only employers can start a conversation.' },
			404: { description: 'Application not found or it belongs to another employer.' }
		}
	}),
	validator('json', startConversationSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid application id' }, 400)
	}),
	async (c) => {
		if (c.get('role') !== 'employer') return c.json({ error: 'Only employers can start a conversation' }, 403)

		const conversation = await openConversation(c.req.valid('json').applicationId, c.get('userId'))
		if (!conversation) return c.json({ error: 'Application not found' }, 404)

		if (conversation.created) notifyParticipants(conversation.participants)
		return c.json({ id: conversation.id }, conversation.created ? 201 : 200)
	}
)

conversationsRoutes.get(
	'/:id',
	describeRoute({
		summary: 'Get a conversation',
		responses: {
			200: { description: 'The conversation.' },
			400: { description: 'Invalid conversation id.' },
			401: { description: 'No valid session.' },
			404: { description: 'Conversation not found or the user is not a participant.' }
		}
	}),
	validateId,
	async (c) => {
		const conversation = await findConversation(c.req.valid('param').id, c.get('userId'))
		if (!conversation) return c.json({ error: 'Conversation not found' }, 404)
		return c.json(conversation)
	}
)

conversationsRoutes.get(
	'/:id/messages',
	describeRoute({
		summary: 'List the messages of a conversation',
		responses: {
			200: { description: 'Messages, oldest first.' },
			400: { description: 'Invalid conversation id.' },
			401: { description: 'No valid session.' },
			404: { description: 'Conversation not found or the user is not a participant.' }
		}
	}),
	validateId,
	async (c) => {
		const { id } = c.req.valid('param')
		const userId = c.get('userId')
		if (!(await findParticipants(id, userId))) return c.json({ error: 'Conversation not found' }, 404)
		return c.json(await listMessages(id, userId))
	}
)

conversationsRoutes.post(
	'/:id/read',
	describeRoute({
		summary: 'Mark the conversation as read up to the given message',
		responses: {
			204: { description: 'The read position is up to date.' },
			400: { description: 'Invalid conversation or message id.' },
			401: { description: 'No valid session.' },
			404: { description: 'Conversation not found or the user is not a participant.' }
		}
	}),
	validateId,
	validator('json', markReadSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid message id' }, 400)
	}),
	async (c) => {
		const { id } = c.req.valid('param')
		const userId = c.get('userId')
		const participants = await findParticipants(id, userId)
		if (!participants) return c.json({ error: 'Conversation not found' }, 404)

		if (await markRead(id, c.req.valid('json').messageId, participants, userId)) {
			notifyParticipants(participants)
		}
		return c.body(null, 204)
	}
)

conversationsRoutes.post(
	'/:id/messages',
	describeRoute({
		summary: 'Send a message in a conversation',
		responses: {
			201: { description: 'The created message.' },
			400: { description: 'Invalid conversation id or message.' },
			401: { description: 'No valid session.' },
			404: { description: 'Conversation not found or the user is not a participant.' }
		}
	}),
	validateId,
	validator('json', sendMessageSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid message' }, 400)
	}),
	async (c) => {
		const { id } = c.req.valid('param')
		const userId = c.get('userId')
		const participants = await findParticipants(id, userId)
		if (!participants) return c.json({ error: 'Conversation not found' }, 404)

		const message = await addMessage(id, userId, c.req.valid('json').body)
		notifyParticipants(participants)
		return c.json(message, 201)
	}
)
