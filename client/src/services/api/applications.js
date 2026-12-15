import { api } from './client'

export const getReceivedApplications = (options) =>
	api('/api/applications/received', { baseUrl: '', cache: 'no-store', ...options })

export const getMyApplications = (options) =>
	api('/api/applications/mine', { baseUrl: '', cache: 'no-store', ...options })

export const getApplicationCvUrl = (applicationId) =>
	`/api/applications/${encodeURIComponent(applicationId)}/cv`

export const getApplicationStatus = (offerId, options) =>
	api(`/api/applications/offer/${encodeURIComponent(offerId)}/status`, { baseUrl: '', ...options })

export const applyToOffer = (offerId, file, options) => {
	const body = new FormData()
	body.append('file', file)
	return api(`/api/applications/offer/${encodeURIComponent(offerId)}`, {
		method: 'POST',
		body,
		baseUrl: '',
		...options
	})
}
