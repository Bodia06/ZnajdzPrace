export function logoUrl(userId: string, logoUpdatedAt: Date | null): string | null {
	return logoUpdatedAt ? `/companies/${userId}/logo?v=${logoUpdatedAt.getTime()}` : null
}
