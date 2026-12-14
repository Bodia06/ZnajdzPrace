import { and, desc, DrizzleQueryError, eq } from 'drizzle-orm'
import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { DatabaseError } from 'pg'
import { requireCandidate, type AuthEnv } from '../auth/require-role.js'
import { db } from '../db/index.js'
import { favorites, offers } from '../db/schema.js'
import { events, FAVORITES_CHANGED, MY_OFFERS_CHANGED } from '../events.js'
import { favoriteParamsSchema } from '../schemas/favorites.js'
import { streamUserEvents } from '../sse.js'

export const favoritesRoutes = new Hono<AuthEnv>()

favoritesRoutes.use('*', requireCandidate)

async function notifyChanged(userId: string, offerId: string) {
	events.emit(FAVORITES_CHANGED, userId)

	const [offer] = await db
		.select({ ownerId: offers.ownerId })
		.from(offers)
		.where(eq(offers.id, offerId))
	if (offer) events.emit(MY_OFFERS_CHANGED, offer.ownerId)
}

favoritesRoutes.get(
	'/',
	describeRoute({
		summary: 'List the ids of the signed-in candidate’s favorite offers',
		responses: {
			200: { description: 'Offer ids, most recently saved first.' },
			401: { description: 'No valid session.' },
			403: { description: 'Only candidates can save offers.' }
		}
	}),
	async (c) => {
		const rows = await db
			.select({ offerId: favorites.offerId })
			.from(favorites)
			.where(eq(favorites.userId, c.get('userId')))
			.orderBy(desc(favorites.createdAt), desc(favorites.offerId))

		return c.json(rows.map((row) => row.offerId))
	}
)

favoritesRoutes.get(
	'/stream',
	describeRoute({
		summary: 'Subscribe to changes of the signed-in candidate’s favorites',
		description:
			'Server-Sent Events stream. Emits `favorites-changed` when the favorites change, for example from another device; clients should refetch the list.',
		responses: { 200: { description: 'text/event-stream' } }
	}),
	(c) => streamUserEvents(c, FAVORITES_CHANGED, c.get('userId'))
)

favoritesRoutes.put(
	'/:offerId',
	describeRoute({
		summary: 'Add an offer to favorites',
		description: 'Idempotent: adding an offer that is already a favorite succeeds.',
		responses: {
			204: { description: 'The offer is a favorite.' },
			400: { description: 'Invalid offer id.' },
			401: { description: 'No valid session.' },
			403: { description: 'Only candidates can save offers.' },
			404: { description: 'Offer not found.' }
		}
	}),
	validator('param', favoriteParamsSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid offer id' }, 400)
	}),
	async (c) => {
		const { offerId } = c.req.valid('param')

		try {
			await db
				.insert(favorites)
				.values({ userId: c.get('userId'), offerId })
				.onConflictDoNothing()
		} catch (error) {
			const cause = error instanceof DrizzleQueryError ? error.cause : error
			if (cause instanceof DatabaseError && cause.code === '23503') {
				return c.json({ error: 'Offer not found' }, 404)
			}
			throw error
		}

		await notifyChanged(c.get('userId'), offerId)
		return c.body(null, 204)
	}
)

favoritesRoutes.delete(
	'/:offerId',
	describeRoute({
		summary: 'Remove an offer from favorites',
		description: 'Idempotent: removing an offer that is not a favorite succeeds.',
		responses: {
			204: { description: 'The offer is not a favorite.' },
			400: { description: 'Invalid offer id.' },
			401: { description: 'No valid session.' },
			403: { description: 'Only candidates can save offers.' }
		}
	}),
	validator('param', favoriteParamsSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid offer id' }, 400)
	}),
	async (c) => {
		const { offerId } = c.req.valid('param')

		await db
			.delete(favorites)
			.where(and(eq(favorites.userId, c.get('userId')), eq(favorites.offerId, offerId)))

		await notifyChanged(c.get('userId'), offerId)
		return c.body(null, 204)
	}
)
