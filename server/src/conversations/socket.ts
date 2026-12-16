import type { Server } from 'node:http'
import { WebSocket, WebSocketServer, type RawData } from 'ws'
import { clientOrigins } from '../config.js'
import { CONVERSATIONS_CHANGED, events } from '../events.js'
import { connect, disconnect } from './presence.js'
import { listPartnerIds } from './repository.js'
import { redeemTicket } from './tickets.js'

const PATH = '/conversations/socket'
const AUTH_TIMEOUT_MS = 5000
const HEARTBEAT_MS = 30_000
const MAX_PAYLOAD_BYTES = 1024
const POLICY_VIOLATION = 1008

function notifyPartners(userId: string) {
	listPartnerIds(userId)
		.then((ids) => {
			for (const id of ids) events.emit(CONVERSATIONS_CHANGED, id)
		})
		.catch((error: unknown) => console.error('Could not broadcast presence', error))
}

function readTicket(data: RawData) {
	try {
		const message: unknown = JSON.parse(data.toString())
		if (typeof message !== 'object' || message === null || !('ticket' in message)) return null
		return typeof message.ticket === 'string' ? message.ticket : null
	} catch {
		return null
	}
}

export function attachConversationsSocket(server: Server) {
	const wss = new WebSocketServer({ noServer: true, maxPayload: MAX_PAYLOAD_BYTES })
	const users = new Map<WebSocket, string>()
	const alive = new WeakSet<WebSocket>()

	const push = (socket: WebSocket, type: string) => {
		if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify({ type }))
	}

	const onChanged = (userId: string) => {
		for (const [socket, owner] of users) {
			if (owner === userId) push(socket, CONVERSATIONS_CHANGED)
		}
	}
	events.on(CONVERSATIONS_CHANGED, onChanged)

	wss.on('connection', (socket) => {
		alive.add(socket)
		socket.on('pong', () => alive.add(socket))
		socket.on('error', () => socket.terminate())

		const authTimeout = setTimeout(() => socket.close(POLICY_VIOLATION), AUTH_TIMEOUT_MS)

		socket.once('message', (data) => {
			clearTimeout(authTimeout)
			const ticket = readTicket(data)
			const userId = ticket ? redeemTicket(ticket) : null
			if (!userId) return socket.close(POLICY_VIOLATION)

			users.set(socket, userId)
			connect(userId, () => notifyPartners(userId))
			push(socket, 'ready')
		})

		socket.once('close', () => {
			clearTimeout(authTimeout)
			const userId = users.get(socket)
			if (!userId) return
			users.delete(socket)
			disconnect(userId, () => notifyPartners(userId))
		})
	})

	server.on('upgrade', (request, socket, head) => {
		const { pathname } = new URL(request.url ?? '/', 'http://localhost')
		const origin = request.headers.origin

		if (pathname !== PATH || !origin || !clientOrigins.includes(origin)) {
			socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\nContent-Length: 0\r\n\r\n')
			return
		}

		wss.handleUpgrade(request, socket, head, (ws) => wss.emit('connection', ws, request))
	})

	const heartbeat = setInterval(() => {
		for (const socket of wss.clients) {
			if (!alive.delete(socket)) socket.terminate()
			else socket.ping()
		}
	}, HEARTBEAT_MS)
	heartbeat.unref()

	return () => {
		clearInterval(heartbeat)
		events.off(CONVERSATIONS_CHANGED, onChanged)
		for (const socket of wss.clients) socket.terminate()
		wss.close()
	}
}
