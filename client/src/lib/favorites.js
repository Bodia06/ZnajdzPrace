const PREFIX = 'znajdz:favorites:'

export const favoritesKey = (userId) => `${PREFIX}${userId}`

export function readFavorites(userId) {
	try {
		const parsed = JSON.parse(window.localStorage.getItem(favoritesKey(userId)) ?? '[]')
		if (!Array.isArray(parsed)) return []
		return [...new Set(parsed.filter((id) => typeof id === 'string'))]
	} catch {
		return []
	}
}

export function writeFavorites(userId, ids) {
	try {
		window.localStorage.setItem(favoritesKey(userId), JSON.stringify(ids))
	} catch {
		return
	}
}
