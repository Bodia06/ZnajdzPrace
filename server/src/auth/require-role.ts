import { getCookie } from 'hono/cookie'
import { createMiddleware } from 'hono/factory'
import { verifyAuthToken } from './jwt.js'
import { sessionCookie } from './session.js'

export type AuthRole = 'candidate' | 'employer'
export type AuthEnv = { Variables: { userId: string; role: AuthRole } }

function requireRole(role: AuthRole | null, forbiddenMessage: string) {
	return createMiddleware<AuthEnv>(async (c, next) => {
		c.header('Cache-Control', 'no-store')

		const user = await verifyAuthToken(getCookie(c, sessionCookie))
		if (!user) return c.json({ error: 'No valid session' }, 401)
		if (role && user.role !== role) return c.json({ error: forbiddenMessage }, 403)

		c.set('userId', user.id)
		c.set('role', user.role)
		await next()
	})
}

export const requireCandidate = requireRole('candidate', 'Only candidates can save offers')
export const requireEmployer = requireRole('employer', 'Only employers can manage offers')
export const requireCvAnalyst = requireRole('candidate', 'Only candidates can analyze a CV')
export const requireUser = requireRole(null, '')
