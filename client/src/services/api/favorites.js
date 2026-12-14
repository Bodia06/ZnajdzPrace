import { HTTP_STATUS } from '@/constants'
import { api, ApiError } from './client'
import { listen } from './events'

const favoritesApi = (path = '', options) => api(`/api/favorites${path}`, { baseUrl: '', ...options })

export async function getFavoriteIds() {
	const data = await favoritesApi()
	if (!Array.isArray(data)) {
		throw new ApiError('Unexpected response from the server', { status: HTTP_STATUS.badGateway })
	}

	return data.filter((id) => typeof id === 'string')
}

export const subscribeToFavorites = (onChange) =>
	listen('/api/favorites/stream', 'favorites-changed', onChange)

export const addFavorite = (offerId) =>
	favoritesApi(`/${encodeURIComponent(offerId)}`, { method: 'PUT' })

export const removeFavorite = (offerId) =>
	favoritesApi(`/${encodeURIComponent(offerId)}`, { method: 'DELETE' })
