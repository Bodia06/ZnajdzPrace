import { API_URL } from '@/config'
import { HTTP_STATUS } from '@/constants'
import { api, ApiError, bffApi, invalidResponse, parseResponse } from './client'
import { listen } from './events'
import {
	companyOffersSchema,
	companySchema,
	createOfferSchema,
	myOffersSchema,
	offerListItemSchema,
	offerSchema
} from '@/utils/validation/offers'

const myOffersApi = (path = '', options) => bffApi(`/api/my-offers${path}`, options)

function parseOfferPayload(payload) {
	const result = createOfferSchema.safeParse(payload)
	if (!result.success)
		throw new ApiError('Invalid offer data', {
			status: HTTP_STATUS.badRequest,
			details: result.error.issues
		})

	return result.data
}

function parseList(data) {
	if (!Array.isArray(data)) throw invalidResponse(['Expected an array of offers'])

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

export async function getSimilarOffers(id, limit, options) {
	const query = new URLSearchParams({ limit: String(limit), exclude: id })

	return parseList(await api(`/offers?${query}`, options))
}

export async function getOffer(id, options) {
	return parseResponse(offerSchema, await api(`/offers/${encodeURIComponent(id)}`, options))
}

export async function getCompany(id, options) {
	return parseResponse(companySchema, await api(`/companies/${encodeURIComponent(id)}`, options))
}

export async function getCompanyOffers(id, page, options) {
	return parseResponse(
		companyOffersSchema,
		await api(`/companies/${encodeURIComponent(id)}/offers?page=${page}`, options)
	)
}

export const createOffer = (payload) =>
	myOffersApi('', { method: 'POST', body: parseOfferPayload(payload) })

export const updateOffer = (id, payload) =>
	myOffersApi(`/${encodeURIComponent(id)}`, { method: 'PUT', body: parseOfferPayload(payload) })

export async function getMyOffers(page, options) {
	return parseResponse(myOffersSchema, await myOffersApi(`?page=${page}`, options))
}

export async function getMyOffer(id, options) {
	return parseResponse(offerSchema, await myOffersApi(`/${encodeURIComponent(id)}`, options))
}

export const setOfferHidden = (id, hidden) =>
	myOffersApi(`/${encodeURIComponent(id)}/visibility`, { method: 'PATCH', body: { hidden } })

export const deleteOffer = (id) =>
	myOffersApi(`/${encodeURIComponent(id)}`, { method: 'DELETE' })

export const subscribeToOffers = (onChange) =>
	listen(`${API_URL}/offers/stream`, 'offers-changed', onChange)

export const subscribeToMyOffers = (onChange) =>
	listen('/api/my-offers/stream', 'my-offers-changed', onChange)
