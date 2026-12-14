import { getCookie } from 'hono/cookie'
import { createMiddleware } from 'hono/factory'
import { verifyAuthToken } from './jwt.js'
import { sessionCookie } from './session.js'

export type AuthEnv = { Variables: { userId: string } }

function requireRole(role: 'candidate' | 'employer', forbiddenMessage: string) {
	return createMiddleware<AuthEnv>(async (c, next) => {
		c.header('Cache-Control', 'no-store')

		const user = await verifyAuthToken(getCookie(c, sessionCookie))
		if (!user) return c.json({ error: 'No valid session' }, 401)
		if (user.role !== role) return c.json({ error: forbiddenMessage }, 403)

		c.set('userId', user.id)
		await next()
	})
}

export const requireCandidate = requireRole('candidate', 'Only candidates can save offers')
export const requireEmployer = requireRole('employer', 'Only employers can manage offers')
