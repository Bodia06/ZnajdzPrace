import { randomUUID } from 'node:crypto'
import { and, desc, eq, or } from 'drizzle-orm'
import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { describeRoute, validator } from 'hono-openapi'
import { z } from 'zod'
import { requireAllowedOrigin } from '../auth/origin.js'
import { requireUser, type AuthEnv } from '../auth/require-role.js'
import { db } from '../db/index.js'
import { applications, offers, users } from '../db/schema.js'
import { deleteObject, getObject, putObject } from '../storage/s3.js'

export const applicationsRoutes = new Hono<AuthEnv>()

applicationsRoutes.use('*', requireAllowedOrigin, requireUser)

const MAX_CV_BYTES = 5 * 1024 * 1024
const cvBodyLimit = bodyLimit({
	maxSize: MAX_CV_BYTES + 64 * 1024,
	onError: (c) => c.json({ error: 'CV is too large' }, 413)
})
const applicationParamsSchema = z.object({ id: z.uuid() })

applicationsRoutes.get(
	'/offer/:id/status',
	describeRoute({
		summary: 'Check whether the current candidate already applied to an offer',
		responses: {
			200: { description: 'Application status for the offer.' },
			400: { description: 'Invalid offer id.' },
			401: { description: 'No valid session.' }
		}
	}),
	validator('param', applicationParamsSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid offer id' }, 400)
	}),
	async (c) => {
		const [existing] = await db.select({ id: applications.id })
			.from(applications)
			.where(and(eq(applications.offerId, c.req.valid('param').id), eq(applications.candidateId, c.get('userId'))))
			.limit(1)
		return c.json({ applied: Boolean(existing) })
	}
)

applicationsRoutes.post(
	'/offer/:id',
	describeRoute({
		summary: 'Apply to an offer with a PDF CV',
		responses: {
			201: { description: 'Application submitted.' },
			400: { description: 'Invalid offer id or missing CV.' },
			401: { description: 'No valid session.' },
			403: { description: 'Only candidates can apply.' },
			404: { description: 'Offer not found or unavailable.' },
			200: { description: 'Existing application updated with a new CV.' },
				413: { description: 'CV is too large.' },
			415: { description: 'CV must be a PDF.' }
		}
	}),
	validator('param', applicationParamsSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid offer id' }, 400)
	}),
	cvBodyLimit,
	async (c) => {
		if (c.get('role') !== 'candidate') return c.json({ error: 'Only candidates can apply' }, 403)
		const form = await c.req.parseBody().catch(() => null)
		const file = form?.file
		if (!(file instanceof File)) return c.json({ error: 'CV file is required' }, 400)
		if (file.size > MAX_CV_BYTES) return c.json({ error: 'CV is too large' }, 413)
		const bytes = new Uint8Array(await file.arrayBuffer())
		if (bytes.length < 5 || ![0x25, 0x50, 0x44, 0x46, 0x2d].every((byte, i) => bytes[i] === byte)) {
			return c.json({ error: 'CV must be a PDF' }, 415)
		}

		const candidateId = c.get('userId')
		const offerId = c.req.valid('param').id
		const cvKey = `cvs/${candidateId}/${randomUUID()}.pdf`
		await putObject(cvKey, bytes, 'application/pdf')
		try {
			const application = await db.transaction(async (tx) => {
				const [offer] = await tx.select({ id: offers.id, ownerId: offers.ownerId, title: offers.title, company: offers.company })
					.from(offers)
					.where(and(eq(offers.id, offerId), eq(offers.hidden, false)))
					.for('update')
				if (!offer) return null
					const [existing] = await tx.select({ id: applications.id, cvKey: applications.cvKey })
						.from(applications)
						.where(and(eq(applications.offerId, offer.id), eq(applications.candidateId, candidateId)))
						.limit(1)
					if (existing) {
						await tx.update(applications).set({ cvKey }).where(eq(applications.id, existing.id))
						return { id: existing.id, replacedKey: existing.cvKey }
					}
					const [created] = await tx.insert(applications).values({
						candidateId,
						employerId: offer.ownerId,
						offerId: offer.id,
						offerTitle: offer.title,
						companyName: offer.company,
						cvKey
					}).returning({ id: applications.id })
					return { id: created.id, replacedKey: null }
				})
				if (application) {
					if (application.replacedKey) await deleteObject(application.replacedKey).catch(() => {})
					return c.json({ id: application.id }, application.replacedKey ? 200 : 201)
				}
		} catch (error) {
			try {
				await deleteObject(cvKey)
			} catch (cleanupError) {
				throw new AggregateError([error, cleanupError], 'Failed to save application and remove its CV', { cause: cleanupError })
			}
			throw error
		}
		await deleteObject(cvKey)
		return c.json({ error: 'Offer not found or unavailable' }, 404)
	}
)

const MAX_HISTORY = 200

applicationsRoutes.get(
	'/mine',
	describeRoute({
		summary: 'List the current candidate’s own applications',
		responses: {
			200: { description: 'Own applications, newest first.' },
			401: { description: 'No valid session.' },
			403: { description: 'Only candidates have an application history.' }
		}
	}),
	async (c) => {
		if (c.get('role') !== 'candidate') return c.json({ error: 'Only candidates can view their applications' }, 403)
		const rows = await db
			.select({
				id: applications.id,
				offerId: applications.offerId,
				offerTitle: applications.offerTitle,
				companyName: applications.companyName,
				createdAt: applications.createdAt,
				offerExists: offers.id,
				offerHidden: offers.hidden
			})
			.from(applications)
			.leftJoin(offers, eq(offers.id, applications.offerId))
			.where(eq(applications.candidateId, c.get('userId')))
			.orderBy(desc(applications.createdAt))
			.limit(MAX_HISTORY)

		return c.json(
			rows.map((row) => ({
				id: row.id,
				offerId: row.offerId,
				offerTitle: row.offerTitle,
				companyName: row.companyName,
				createdAt: row.createdAt.toISOString(),
				available: row.offerExists !== null && row.offerHidden === false
			}))
		)
	}
)

const MAX_RECEIVED = 200

applicationsRoutes.get(
	'/received',
	describeRoute({
		summary: 'List applications received for the current employer’s offers',
		responses: {
			200: { description: 'Received applications, newest first.' },
			401: { description: 'No valid session.' },
			403: { description: 'Only employers can list received applications.' }
		}
	}),
	async (c) => {
		if (c.get('role') !== 'employer') return c.json({ error: 'Only employers can view applications' }, 403)
		const rows = await db
			.select({
				id: applications.id,
				offerId: applications.offerId,
				offerTitle: applications.offerTitle,
				createdAt: applications.createdAt,
				candidateFirstName: users.firstName,
				candidateLastName: users.lastName,
				candidateEmail: users.email
			})
			.from(applications)
			.innerJoin(users, eq(users.id, applications.candidateId))
			.where(eq(applications.employerId, c.get('userId')))
			.orderBy(desc(applications.createdAt))
			.limit(MAX_RECEIVED)

		return c.json(
			rows.map((row) => ({
				id: row.id,
				offerId: row.offerId,
				offerTitle: row.offerTitle,
				createdAt: row.createdAt.toISOString(),
				candidate: { firstName: row.candidateFirstName, lastName: row.candidateLastName, email: row.candidateEmail }
			}))
		)
	}
)

applicationsRoutes.get(
	'/:id/cv',
	describeRoute({
		summary: 'Download the CV attached to an application',
		responses: {
			200: { description: 'The application CV in PDF format.' },
			400: { description: 'Invalid application id.' },
			401: { description: 'No valid session.' },
			404: { description: 'Application not found.' },
			500: { description: 'Could not retrieve the stored CV.' }
		}
	}),
	validator('param', applicationParamsSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid application id' }, 400)
	}),
	async (c) => {
		const { id } = c.req.valid('param')
		const userId = c.get('userId')
		const [application] = await db
			.select({ cvKey: applications.cvKey })
			.from(applications)
			.where(and(eq(applications.id, id), or(eq(applications.candidateId, userId), eq(applications.employerId, userId))))

		if (!application) return c.json({ error: 'Application not found' }, 404)
		const cv = await getObject(application.cvKey)
		if (!cv) throw new Error('Stored application CV was not found')

		c.header('Content-Type', 'application/pdf')
		c.header('Content-Disposition', 'attachment; filename="cv.pdf"')
		c.header('X-Content-Type-Options', 'nosniff')
		if (cv.contentLength !== undefined) c.header('Content-Length', String(cv.contentLength))
		return c.body(cv.body)
	}
)
