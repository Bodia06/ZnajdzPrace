import { bffApi, invalidResponse } from './client'
import { listen } from './events'

const favoritesApi = (path = '', options) => bffApi(`/api/favorites${path}`, options)

export async function getFavoriteIds() {
	const data = await favoritesApi()
	if (!Array.isArray(data)) throw invalidResponse()

	return data.filter((id) => typeof id === 'string')
}

export const subscribeToFavorites = (onChange) =>
	listen('/api/favorites/stream', 'favorites-changed', onChange)

export const addFavorite = (offerId) =>
	favoritesApi(`/${encodeURIComponent(offerId)}`, { method: 'PUT' })

export const removeFavorite = (offerId) =>
	favoritesApi(`/${encodeURIComponent(offerId)}`, { method: 'DELETE' })
