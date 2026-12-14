import { getCookie } from 'hono/cookie'
import { createMiddleware } from 'hono/factory'
import { verifyAuthToken } from './jwt.js'
import { sessionCookie } from './session.js'

export type CandidateEnv = { Variables: { userId: string } }

export const requireCandidate = createMiddleware<CandidateEnv>(async (c, next) => {
	c.header('Cache-Control', 'no-store')

	const user = await verifyAuthToken(getCookie(c, sessionCookie))
	if (!user) return c.json({ error: 'No valid session' }, 401)
	if (user.role !== 'candidate') return c.json({ error: 'Only candidates can save offers' }, 403)

	c.set('userId', user.id)
	await next()
})
