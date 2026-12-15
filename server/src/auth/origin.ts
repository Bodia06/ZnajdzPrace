import { createMiddleware } from 'hono/factory'
import { clientOrigins } from '../config.js'

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS'])

export const requireAllowedOrigin = createMiddleware(async (c, next) => {
	if (!SAFE_METHODS.has(c.req.method)) {
		const origin = c.req.header('Origin')
		if (origin && origin !== new URL(c.req.url).origin && !clientOrigins.includes(origin)) {
			return c.json({ error: 'Request origin is not allowed' }, 403)
		}
	}
	await next()
})
