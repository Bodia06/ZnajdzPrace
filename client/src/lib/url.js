const WEB_PROTOCOLS = ['http:', 'https:']

export function safeWebUrl(value) {
	if (typeof value !== 'string' || value.trim() === '') return null
	try {
		const url = new URL(value.trim())
		return WEB_PROTOCOLS.includes(url.protocol) ? url.href : null
	} catch {
		return null
	}
}
