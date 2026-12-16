import { api } from './client'
import { API_URL } from '@/config'

const SOCKET_URL = `${API_URL.replace(/\/+$/, '').replace(/^http/, 'ws')}/conversations/socket`
const MIN_RETRY_MS = 1000
const MAX_RETRY_MS = 15_000

const conversationsApi = (path = '', options) =>
	api(`/api/conversations${path}`, { baseUrl: '', cache: 'no-store', ...options })

const conversationPath = (id) => `/${encodeURIComponent(id)}`

export const getConversations = (options) => conversationsApi('', options)

export const openConversation = (applicationId) =>
	conversationsApi('', { method: 'POST', body: { applicationId } })

export const getMessages = (id, options) => conversationsApi(`${conversationPath(id)}/messages`, options)

export const sendMessage = (id, body) =>
	conversationsApi(`${conversationPath(id)}/messages`, { method: 'POST', body: { body } })

export const markConversationRead = (id, messageId) =>
	conversationsApi(`${conversationPath(id)}/read`, { method: 'POST', body: { messageId } })

export function subscribeToConversations(onChange) {
	let socket = null
	let timer = null
	let delay = MIN_RETRY_MS
	let stopped = false

	function scheduleReconnect() {
		if (stopped) return
		clearTimeout(timer)
		timer = setTimeout(open, delay)
		delay = Math.min(delay * 2, MAX_RETRY_MS)
	}

	async function open() {
		let ticket
		try {
			;({ ticket } = await conversationsApi('/socket-ticket', { method: 'POST' }))
		} catch {
			return scheduleReconnect()
		}
		if (stopped) return

		socket = new WebSocket(SOCKET_URL)
		socket.onopen = () => socket.send(JSON.stringify({ ticket }))
		socket.onmessage = (event) => {
			const { type } = JSON.parse(event.data)
			if (type === 'ready') delay = MIN_RETRY_MS
			if (type === 'ready' || type === 'conversations-changed') onChange()
		}
		socket.onclose = scheduleReconnect
	}

	open()

	return () => {
		stopped = true
		clearTimeout(timer)
		socket?.close()
	}
}
