import { randomUUID } from 'node:crypto'
import { eq } from 'drizzle-orm'
import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import { createMiddleware } from 'hono/factory'
import { describeRoute, validator } from 'hono-openapi'
import { createAuthToken, readAuthClaims, revokeAuthToken } from '../auth/jwt.js'
import { requireAllowedOrigin } from '../auth/origin.js'
import { hashPassword, verifyPassword } from '../auth/password.js'
import { requireUser, type AuthEnv } from '../auth/require-role.js'
import { sessionCookie, sessionCookieOptions } from '../auth/session.js'
import { isUniqueEmailViolation } from '../db/errors.js'
import { db } from '../db/index.js'
import { users } from '../db/schema.js'
import { events, OFFERS_CHANGED } from '../events.js'
import {
	candidateProfileSchema,
	deleteAccountSchema,
	emailChangeSchema,
	employerProfileSchema,
	passwordChangeSchema
} from '../schemas/account.js'
import { deleteObject, putObject } from '../storage/s3.js'
import { logoUrl } from '../storage/logo-url.js'
import { detectImageType, LOGO_CONTENT_TYPES, LOGO_MAX_BYTES } from '../uploads/image-type.js'

export const accountRoutes = new Hono<AuthEnv>()

accountRoutes.use('*', requireAllowedOrigin, requireUser)

const jsonBodyLimit = bodyLimit({
	maxSize: 8 * 1024,
	onError: (c) => c.json({ error: 'Request body is too large' }, 413)
})
const logoBodyLimit = bodyLimit({
	maxSize: LOGO_MAX_BYTES + 64 * 1024,
	onError: (c) => c.json({ error: 'Logo is too large' }, 413)
})

const employerOnly = createMiddleware<AuthEnv>(async (c, next) => {
	if (c.get('role') !== 'employer') return c.json({ error: 'Only employers can manage a company logo' }, 403)
	await next()
})

const invalidPassword = { error: 'Invalid password' }

async function passwordMatches(userId: string, password: string) {
	const [user] = await db.select({ passwordHash: users.passwordHash }).from(users).where(eq(users.id, userId))
	return Boolean(user) && (await verifyPassword(user.passwordHash, password))
}

const notifyOffersChanged = () => events.emit(OFFERS_CHANGED)

async function removeObjectQuietly(key: string | null) {
	if (!key) return
	try {
		await deleteObject(key)
	} catch {
		console.error('Failed to delete a stored logo')
	}
}

accountRoutes.get(
	'/',
	describeRoute({
		summary: 'Get the signed-in account profile',
		responses: { 200: { description: 'Profile fields for the account role.' }, 401: { description: 'No valid session.' } }
	}),
	async (c) => {
		const userId = c.get('userId')
		const [user] = await db.select().from(users).where(eq(users.id, userId))
		if (!user) return c.json({ error: 'No valid session' }, 401)

		if (user.role === 'candidate') {
			return c.json({ role: user.role, email: user.email, firstName: user.firstName, lastName: user.lastName })
		}

		return c.json({
			role: user.role,
			email: user.email,
			companyName: user.companyName,
			nip: user.nip,
			companyDescription: user.companyDescription,
			companyWebsite: user.companyWebsite,
			logoUrl: logoUrl(user.id, user.logoUpdatedAt)
		})
	}
)

accountRoutes.patch(
	'/profile',
	describeRoute({
		summary: 'Update the signed-in account profile',
		description: 'Candidates send firstName and lastName; employers send companyName, nip, companyDescription and companyWebsite.',
		responses: {
			204: { description: 'Profile updated.' },
			400: { description: 'Invalid profile data.' },
			403: { description: 'Request origin is not allowed.' }
		}
	}),
	jsonBodyLimit,
	async (c) => {
		const userId = c.get('userId')
		const body = await c.req.json().catch(() => null)

		if (c.get('role') === 'candidate') {
			const result = candidateProfileSchema.safeParse(body)
			if (!result.success) return c.json({ error: 'Invalid profile data', details: result.error.issues }, 400)
			await db.update(users).set(result.data).where(eq(users.id, userId))
			return c.body(null, 204)
		}

		const result = employerProfileSchema.safeParse(body)
		if (!result.success) return c.json({ error: 'Invalid profile data', details: result.error.issues }, 400)
		await db.update(users).set(result.data).where(eq(users.id, userId))
		notifyOffersChanged()
		return c.body(null, 204)
	}
)

accountRoutes.patch(
	'/email',
	describeRoute({
		summary: 'Change the account email',
		responses: {
			204: { description: 'Email changed.' },
			400: { description: 'Invalid email data.' },
			403: { description: 'Wrong password.' },
			409: { description: 'Email already registered.' }
		}
	}),
	jsonBodyLimit,
	validator('json', emailChangeSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid email data', details: result.error }, 400)
	}),
	async (c) => {
		const userId = c.get('userId')
		const { email, currentPassword } = c.req.valid('json')
		if (!(await passwordMatches(userId, currentPassword))) return c.json(invalidPassword, 403)

		try {
			await db.update(users).set({ email }).where(eq(users.id, userId))
		} catch (error) {
			if (isUniqueEmailViolation(error)) return c.json({ error: 'Email already registered' }, 409)
			throw error
		}
		return c.body(null, 204)
	}
)

accountRoutes.put(
	'/password',
	describeRoute({
		summary: 'Change the account password',
		description: 'Signs out every other session and issues a fresh session cookie for this one.',
		responses: {
			204: { description: 'Password changed. Sets a new session cookie.' },
			400: { description: 'Invalid password data.' },
			403: { description: 'Wrong current password.' }
		}
	}),
	jsonBodyLimit,
	validator('json', passwordChangeSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid password data', details: result.error }, 400)
	}),
	async (c) => {
		const userId = c.get('userId')
		const { currentPassword, newPassword } = c.req.valid('json')
		if (!(await passwordMatches(userId, currentPassword))) return c.json(invalidPassword, 403)

		const token = getCookie(c, sessionCookie)
		const claims = await readAuthClaims(token)
		const passwordHash = await hashPassword(newPassword)
		await db.update(users).set({ passwordHash, tokensValidAfter: new Date() }).where(eq(users.id, userId))
		await revokeAuthToken(token)

		const remember = claims ? claims.exp - claims.iat > 60 * 60 : false
		const fresh = await createAuthToken({ id: userId, role: c.get('role') }, remember)
		setCookie(c, sessionCookie, fresh.token, { ...sessionCookieOptions, maxAge: fresh.maxAge })
		return c.body(null, 204)
	}
)

accountRoutes.delete(
	'/',
	describeRoute({
		summary: 'Delete the account with its offers, favorites and logo',
		responses: {
			204: { description: 'Account deleted and session cleared.' },
			400: { description: 'Invalid data.' },
			403: { description: 'Wrong password.' }
		}
	}),
	jsonBodyLimit,
	validator('json', deleteAccountSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid data' }, 400)
	}),
	async (c) => {
		const userId = c.get('userId')
		const { currentPassword } = c.req.valid('json')
		if (!(await passwordMatches(userId, currentPassword))) return c.json(invalidPassword, 403)

		const [removed] = await db.delete(users).where(eq(users.id, userId)).returning({ logoKey: users.logoKey })
		await removeObjectQuietly(removed?.logoKey ?? null)
		await revokeAuthToken(getCookie(c, sessionCookie))
		deleteCookie(c, sessionCookie, sessionCookieOptions)
		notifyOffersChanged()
		return c.body(null, 204)
	}
)

accountRoutes.put(
	'/logo',
	describeRoute({
		summary: 'Upload the company logo',
		description: 'multipart/form-data with a `file` field. PNG, JPEG or WebP up to 512 KB; the format is detected from the file content.',
		responses: {
			200: { description: 'Logo stored. Returns its versioned URL.' },
			400: { description: 'Missing file.' },
			403: { description: 'Only employers can manage a company logo.' },
			413: { description: 'Logo is too large.' },
			415: { description: 'Unsupported logo format.' }
		}
	}),
	employerOnly,
	logoBodyLimit,
	async (c) => {
		const userId = c.get('userId')
		const form = await c.req.parseBody().catch(() => null)
		const file = form?.file
		if (!(file instanceof File)) return c.json({ error: 'Logo file is required' }, 400)
		if (file.size > LOGO_MAX_BYTES) return c.json({ error: 'Logo is too large' }, 413)

		const bytes = new Uint8Array(await file.arrayBuffer())
		const type = detectImageType(bytes)
		if (!type) return c.json({ error: 'Unsupported logo format' }, 415)

		const key = `logos/${userId}/${randomUUID()}.${type}`
		const [current] = await db.select({ logoKey: users.logoKey }).from(users).where(eq(users.id, userId))
		await putObject(key, bytes, LOGO_CONTENT_TYPES[type])

		const logoUpdatedAt = new Date()
		try {
			await db.update(users).set({ logoKey: key, logoUpdatedAt }).where(eq(users.id, userId))
		} catch (error) {
			await removeObjectQuietly(key)
			throw error
		}

		await removeObjectQuietly(current?.logoKey ?? null)
		notifyOffersChanged()
		return c.json({ logoUrl: logoUrl(userId, logoUpdatedAt) })
	}
)

accountRoutes.delete(
	'/logo',
	describeRoute({
		summary: 'Remove the company logo',
		responses: {
			204: { description: 'Logo removed.' },
			403: { description: 'Only employers can manage a company logo.' }
		}
	}),
	employerOnly,
	async (c) => {
		const userId = c.get('userId')
		const [current] = await db.select({ logoKey: users.logoKey }).from(users).where(eq(users.id, userId))
		await db.update(users).set({ logoKey: null, logoUpdatedAt: null }).where(eq(users.id, userId))
		await removeObjectQuietly(current?.logoKey ?? null)
		notifyOffersChanged()
		return c.body(null, 204)
	}
)
