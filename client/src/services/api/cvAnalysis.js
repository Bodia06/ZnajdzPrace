import { bffApi } from './client'
import { CV_ANALYSIS_TIMEOUT_MS } from '@/constants/analysis/content'

export const analyzeCv = (file, { offerId, ...options } = {}) => {
	const body = new FormData()
	body.append('file', file)
	if (offerId) body.append('offerId', offerId)
	return bffApi('/api/cv-analysis', {
		method: 'POST',
		body,
		timeoutMs: CV_ANALYSIS_TIMEOUT_MS,
		...options
	})
}
