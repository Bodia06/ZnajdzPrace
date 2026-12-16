import { z } from 'zod'

export const MAX_MESSAGE_LENGTH = 4000

export const conversationParamsSchema = z.object({ id: z.uuid() })

export const startConversationSchema = z.strictObject({ applicationId: z.uuid() })

export const markReadSchema = z.strictObject({ messageId: z.uuid() })

export const sendMessageSchema = z.strictObject({
	body: z.string().trim().min(1, 'Message cannot be empty').max(MAX_MESSAGE_LENGTH)
})
