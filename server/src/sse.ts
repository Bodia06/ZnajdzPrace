import type { Context } from 'hono'
import { streamSSE } from 'hono/streaming'
import { events } from './events.js'

const HEARTBEAT_MS = 25_000

export function streamUserEvents(c: Context, eventName: string, userId: string) {
	return streamSSE(c, async (stream) => {
		const onChange = (changedUserId: string) => {
			if (changedUserId === userId) void stream.writeSSE({ event: eventName, data: '{}' })
		}
		events.on(eventName, onChange)

		const closed = new Promise<void>((resolve) => stream.onAbort(resolve))
		stream.onAbort(() => {
			events.off(eventName, onChange)
		})

		await stream.writeSSE({ event: 'ready', data: '{}' })

		while (!stream.aborted) {
			await stream.sleep(HEARTBEAT_MS)
			if (!stream.aborted) await stream.write(': ping\n\n')
		}
		await closed
	})
}
