const RATE_LIMIT = 10
const RATE_WINDOW_MS = 60 * 60 * 1000

const requestLog = new Map<string, number[]>()

export function takeAnalysisSlot(userId: string, now = Date.now()) {
	for (const [id, times] of requestLog) {
		const recent = times.filter((time) => now - time < RATE_WINDOW_MS)
		if (recent.length) requestLog.set(id, recent)
		else requestLog.delete(id)
	}

	const times = requestLog.get(userId) ?? []
	if (times.length >= RATE_LIMIT) return false

	requestLog.set(userId, [...times, now])
	return true
}
