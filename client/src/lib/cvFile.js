import { CV_ERRORS, CV_MAX_BYTES, CV_TYPE } from '@/constants/applications/apply'

export function validateCvFile(file) {
	if (!file) return CV_ERRORS.required
	const isPdf = file.type === CV_TYPE || (!file.type && file.name?.toLowerCase().endsWith('.pdf'))
	if (!isPdf) return CV_ERRORS.type
	if (file.size === 0) return CV_ERRORS.empty
	if (file.size > CV_MAX_BYTES) return CV_ERRORS.size
	return null
}

export function formatFileSize(bytes) {
	if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
	return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`
}
