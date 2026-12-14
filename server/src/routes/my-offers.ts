import { and, count, desc, eq, sql } from 'drizzle-orm'
import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { z } from 'zod'
import { requireEmployer, type AuthEnv } from '../auth/require-role.js'
import { db } from '../db/index.js'
import { favorites, offers } from '../db/schema.js'
import { events, MY_OFFERS_CHANGED, OFFERS_CHANGED } from '../events.js'
import {
	createOfferSchema,
	myOffersQuerySchema,
	offerParamsSchema,
	offerVisibilitySchema
} from '../schemas/offers.js'
import { streamUserEvents } from '../sse.js'

export const myOffersRoutes = new Hono<AuthEnv>()

myOffersRoutes.use('*', requireEmployer)

const notifyChanged = (ownerId: string) => {
	events.emit(OFFERS_CHANGED)
	events.emit(MY_OFFERS_CHANGED, ownerId)
}

const PAGE_SIZE = 5

const toColumns = (offer: z.infer<typeof createOfferSchema>) => ({
	...offer,
	address: offer.address ?? null,
	latitude: offer.latitude ?? null,
	longitude: offer.longitude ?? null,
	salaryFrom: offer.salaryFrom ?? null,
	salaryTo: offer.salaryTo ?? null,
	salaryContract: offer.salaryContract ?? null,
	validUntil: offer.validUntil ?? null
})

const invalidParams = { error: 'Invalid offer id' }

myOffersRoutes.get(
	'/',
	describeRoute({
		summary: 'List the signed-in employer’s offers',
		responses: {
			200: { description: 'One page of own offers, newest first, including hidden ones.' },
			401: { description: 'No valid session.' },
			403: { description: 'Only employers can manage offers.' }
		}
	}),
	validator('query', myOffersQuerySchema),
	async (c) => {
		const ownerId = c.get('userId')
		const { page } = c.req.valid('query')

		const [{ total }] = await db
			.select({ total: count() })
			.from(offers)
			.where(eq(offers.ownerId, ownerId))
		const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
		const current = Math.min(page, totalPages)

		const items = await db
			.select({
				id: offers.id,
				title: offers.title,
				company: offers.company,
				location: offers.location,
				validUntil: offers.validUntil,
				hidden: offers.hidden,
				createdAt: offers.createdAt,
				savedCount: sql<number>`(select count(*)::int from ${favorites} where ${favorites.offerId} = ${offers.id})`
			})
			.from(offers)
			.where(eq(offers.ownerId, ownerId))
			.orderBy(desc(offers.createdAt), desc(offers.id))
			.limit(PAGE_SIZE)
			.offset((current - 1) * PAGE_SIZE)

		return c.json({ items, page: current, totalPages, total })
	}
)

myOffersRoutes.get(
	'/stream',
	describeRoute({
		summary: 'Subscribe to changes of the signed-in employer’s offers',
		description:
			'Server-Sent Events stream. Emits `my-offers-changed` when the employer’s offers change or are saved by candidates; clients should refetch the list.',
		responses: { 200: { description: 'text/event-stream' } }
	}),
	(c) => streamUserEvents(c, MY_OFFERS_CHANGED, c.get('userId'))
)

myOffersRoutes.get(
	'/:id',
	describeRoute({
		summary: 'Get one of the signed-in employer’s offers, hidden or not',
		responses: {
			200: { description: 'Full offer details.' },
			400: { description: 'Invalid offer id.' },
			404: { description: 'Offer not found.' }
		}
	}),
	validator('param', offerParamsSchema, (result, c) => {
		if (!result.success) return c.json(invalidParams, 400)
	}),
	async (c) => {
		const { id } = c.req.valid('param')
		const [offer] = await db
			.select()
			.from(offers)
			.where(and(eq(offers.id, id), eq(offers.ownerId, c.get('userId'))))

		if (!offer) return c.json({ error: 'Offer not found' }, 404)
		return c.json(offer)
	}
)

myOffersRoutes.post(
	'/',
	describeRoute({
		summary: 'Create a job offer owned by the signed-in employer',
		description: 'Salary is gross PLN per month. Optional: address, coordinates (both or none), salary, validUntil and the list fields.',
		responses: {
			201: { description: 'Offer created. Returns its id.' },
			400: { description: 'Invalid JSON or offer data.' },
			401: { description: 'No valid session.' },
			403: { description: 'Only employers can manage offers.' }
		}
	}),
	validator('json', createOfferSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid offer data', details: result.error }, 400)
	}),
	async (c) => {
		const [offer] = await db
			.insert(offers)
			.values({ ...toColumns(c.req.valid('json')), ownerId: c.get('userId') })
			.returning({ id: offers.id })

		notifyChanged(c.get('userId'))
		return c.json(offer, 201)
	}
)

myOffersRoutes.put(
	'/:id',
	describeRoute({
		summary: 'Replace the content of one of the signed-in employer’s offers',
		responses: {
			200: { description: 'Offer updated. Returns its id.' },
			400: { description: 'Invalid offer id or data.' },
			404: { description: 'Offer not found.' }
		}
	}),
	validator('param', offerParamsSchema, (result, c) => {
		if (!result.success) return c.json(invalidParams, 400)
	}),
	validator('json', createOfferSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid offer data', details: result.error }, 400)
	}),
	async (c) => {
		const { id } = c.req.valid('param')
		const [offer] = await db
			.update(offers)
			.set(toColumns(c.req.valid('json')))
			.where(and(eq(offers.id, id), eq(offers.ownerId, c.get('userId'))))
			.returning({ id: offers.id })

		if (!offer) return c.json({ error: 'Offer not found' }, 404)

		notifyChanged(c.get('userId'))
		return c.json(offer)
	}
)

myOffersRoutes.patch(
	'/:id/visibility',
	describeRoute({
		summary: 'Hide or show one of the signed-in employer’s offers',
		responses: {
			204: { description: 'Visibility changed.' },
			400: { description: 'Invalid offer id or data.' },
			404: { description: 'Offer not found.' }
		}
	}),
	validator('param', offerParamsSchema, (result, c) => {
		if (!result.success) return c.json(invalidParams, 400)
	}),
	validator('json', offerVisibilitySchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid visibility data' }, 400)
	}),
	async (c) => {
		const { id } = c.req.valid('param')
		const { hidden } = c.req.valid('json')
		const [offer] = await db
			.update(offers)
			.set({ hidden })
			.where(and(eq(offers.id, id), eq(offers.ownerId, c.get('userId'))))
			.returning({ id: offers.id })

		if (!offer) return c.json({ error: 'Offer not found' }, 404)

		notifyChanged(c.get('userId'))
		return c.body(null, 204)
	}
)

myOffersRoutes.delete(
	'/:id',
	describeRoute({
		summary: 'Delete one of the signed-in employer’s offers',
		responses: {
			204: { description: 'Offer deleted.' },
			400: { description: 'Invalid offer id.' },
			404: { description: 'Offer not found.' }
		}
	}),
	validator('param', offerParamsSchema, (result, c) => {
		if (!result.success) return c.json(invalidParams, 400)
	}),
	async (c) => {
		const { id } = c.req.valid('param')
		const [offer] = await db
			.delete(offers)
			.where(and(eq(offers.id, id), eq(offers.ownerId, c.get('userId'))))
			.returning({ id: offers.id })

		if (!offer) return c.json({ error: 'Offer not found' }, 404)

		notifyChanged(c.get('userId'))
		return c.body(null, 204)
	}
)
