export const LOGO_MAX_BYTES = 2 * 1024 * 1024
export const LOGO_TYPES = ['image/png', 'image/jpeg', 'image/webp']
export const LOGO_ACCEPT = LOGO_TYPES.join(',')

export const LOGO_ERRORS = {
	type: 'Logo musi być plikiem PNG, JPEG lub WebP.',
	size: 'Logo może mieć maksymalnie 2 MB.'
}

export const COMPANY_DESCRIPTION_MAX = 2000
export const COMPANY_WEBSITE_MAX = 2048
