import { API_URL } from '@/config'
import { HTTP_STATUS } from '@/constants'
import { api, ApiError } from './client'
import { listen } from './events'
import {
	companyOffersSchema,
	companySchema,
	createOfferSchema,
	myOffersSchema,
	offerListItemSchema,
	offerSchema
} from '@/utils/validation/offers'

const myOffersApi = (path = '', options) => api(`/api/my-offers${path}`, { baseUrl: '', ...options })

function parseOfferPayload(payload) {
	const result = createOfferSchema.safeParse(payload)
	if (!result.success)
		throw new ApiError('Invalid offer data', {
			status: HTTP_STATUS.badRequest,
			details: result.error.issues
		})

	return result.data
}

const invalidResponse = (error) =>
	new ApiError('Unexpected response from the server', {
		status: HTTP_STATUS.badGateway,
		details: error.issues
	})

function parseList(data) {
	if (!Array.isArray(data)) throw invalidResponse({ issues: ['Expected an array of offers'] })

	return data.flatMap((item) => {
		const result = offerListItemSchema.safeParse(item)
		if (result.success) return [result.data]

		console.warn('Skipped an invalid offer', item?.id, result.error.issues)
		return []
	})
}

export async function getOffers(options) {
	return parseList(await api('/offers', options))
}

export async function getOffer(id, options) {
	const result = offerSchema.safeParse(await api(`/offers/${encodeURIComponent(id)}`, options))
	if (!result.success) throw invalidResponse(result.error)

	return result.data
}

export async function getCompany(id, options) {
	const result = companySchema.safeParse(await api(`/companies/${encodeURIComponent(id)}`, options))
	if (!result.success) throw invalidResponse(result.error)

	return result.data
}

export async function getCompanyOffers(id, page, options) {
	const result = companyOffersSchema.safeParse(
		await api(`/companies/${encodeURIComponent(id)}/offers?page=${page}`, options)
	)
	if (!result.success) throw invalidResponse(result.error)

	return result.data
}

export const createOffer = (payload) =>
	myOffersApi('', { method: 'POST', body: parseOfferPayload(payload) })

export const updateOffer = (id, payload) =>
	myOffersApi(`/${encodeURIComponent(id)}`, { method: 'PUT', body: parseOfferPayload(payload) })

export async function getMyOffers(page, options) {
	const result = myOffersSchema.safeParse(await myOffersApi(`?page=${page}`, options))
	if (!result.success) throw invalidResponse(result.error)

	return result.data
}

export async function getMyOffer(id, options) {
	const result = offerSchema.safeParse(await myOffersApi(`/${encodeURIComponent(id)}`, options))
	if (!result.success) throw invalidResponse(result.error)

	return result.data
}

export const setOfferHidden = (id, hidden) =>
	myOffersApi(`/${encodeURIComponent(id)}/visibility`, { method: 'PATCH', body: { hidden } })

export const deleteOffer = (id) =>
	myOffersApi(`/${encodeURIComponent(id)}`, { method: 'DELETE' })

export const subscribeToOffers = (onChange) =>
	listen(`${API_URL}/offers/stream`, 'offers-changed', onChange)

export const subscribeToMyOffers = (onChange) =>
	listen('/api/my-offers/stream', 'my-offers-changed', onChange)
