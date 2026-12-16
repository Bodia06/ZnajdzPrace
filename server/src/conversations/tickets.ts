import { randomBytes } from 'node:crypto'

const TICKET_TTL_MS = 30_000

const tickets = new Map<string, { userId: string; expiresAt: number }>()

export function issueTicket(userId: string) {
	const now = Date.now()
	for (const [ticket, { expiresAt }] of tickets) {
		if (expiresAt <= now) tickets.delete(ticket)
	}

	const ticket = randomBytes(32).toString('base64url')
	tickets.set(ticket, { userId, expiresAt: now + TICKET_TTL_MS })
	return ticket
}

export function redeemTicket(ticket: string) {
	const entry = tickets.get(ticket)
	tickets.delete(ticket)
	return entry && entry.expiresAt > Date.now() ? entry.userId : null
}
