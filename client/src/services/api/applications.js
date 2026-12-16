import { bffApi } from './client'

const applicationsApi = (path, options) => bffApi(`/api/applications${path}`, options)

const offerPath = (offerId) => `/offer/${encodeURIComponent(offerId)}`

export const getReceivedApplications = (options) =>
	applicationsApi('/received', { cache: 'no-store', ...options })

export const getMyApplications = (options) =>
	applicationsApi('/mine', { cache: 'no-store', ...options })

export const getApplicationCvUrl = (applicationId) =>
	`/api/applications/${encodeURIComponent(applicationId)}/cv`

export const getApplicationStatus = (offerId, options) =>
	applicationsApi(`${offerPath(offerId)}/status`, options)

export const applyToOffer = (offerId, file, options) => {
	const body = new FormData()
	body.append('file', file)
	return applicationsApi(offerPath(offerId), { method: 'POST', body, ...options })
}
