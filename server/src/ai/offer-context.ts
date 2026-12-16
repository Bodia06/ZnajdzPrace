import { and, eq } from 'drizzle-orm'
import { db } from '../db/index.js'
import { offers } from '../db/schema.js'
import { offerParamsSchema } from '../schemas/offers.js'
import type { OfferContext } from './cv-analysis.js'

export async function findOfferContext(id: unknown): Promise<OfferContext | null> {
	const params = offerParamsSchema.safeParse({ id })
	if (!params.success) return null

	const [offer] = await db
		.select({
			title: offers.title,
			company: offers.company,
			description: offers.description,
			requirements: offers.requirements,
			levels: offers.levels,
			tags: offers.tags,
			duties: offers.duties,
			skills: offers.skills
		})
		.from(offers)
		.where(and(eq(offers.id, params.data.id), eq(offers.hidden, false)))

	return offer ?? null
}
