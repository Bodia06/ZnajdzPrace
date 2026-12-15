export function isTokenStale(issuedAt: number, validAfter: Date | null): boolean {
	if (!validAfter) return false
	return issuedAt < Math.floor(validAfter.getTime() / 1000)
}
