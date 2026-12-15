import { LOGO_ERRORS, LOGO_MAX_BYTES, LOGO_TYPES } from '@/constants/settings/logo'

export function validateLogoFile({ type, size }) {
	if (!LOGO_TYPES.includes(type)) return LOGO_ERRORS.type
	if (size > LOGO_MAX_BYTES) return LOGO_ERRORS.size
	return null
}
