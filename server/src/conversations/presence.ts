const OFFLINE_GRACE_MS = 3000

const connections = new Map<string, number>()
const offlineTimers = new Map<string, NodeJS.Timeout>()

export function isOnline(userId: string) {
	return connections.has(userId) || offlineTimers.has(userId)
}

export function connect(userId: string, onOnline: () => void) {
	const wasOnline = isOnline(userId)
	clearTimeout(offlineTimers.get(userId))
	offlineTimers.delete(userId)
	connections.set(userId, (connections.get(userId) ?? 0) + 1)
	if (!wasOnline) onOnline()
}

export function disconnect(userId: string, onOffline: () => void) {
	const remaining = (connections.get(userId) ?? 0) - 1
	if (remaining > 0) {
		connections.set(userId, remaining)
		return
	}

	connections.delete(userId)
	const timer = setTimeout(() => {
		offlineTimers.delete(userId)
		onOffline()
	}, OFFLINE_GRACE_MS)
	timer.unref()
	offlineTimers.set(userId, timer)
}
