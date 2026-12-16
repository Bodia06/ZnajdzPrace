import { CV_ANALYSIS_DATA } from '@/constants/analysis/content'
import { CV_ERRORS } from '@/constants/applications/apply'

const { errors } = CV_ANALYSIS_DATA

const BY_STATUS = {
	400: CV_ERRORS.required,
	401: errors.unauthorized,
	403: errors.forbidden,
	413: CV_ERRORS.size,
	415: CV_ERRORS.type,
	429: errors.tooManyRequests,
	504: errors.timeout
}

export function getCvAnalysisErrorMessage(error) {
	if (error?.isNetwork) return error.message === 'Request timed out' ? errors.timeout : errors.network
	return errors[error?.details] ?? BY_STATUS[error?.status] ?? errors.unavailable
}
