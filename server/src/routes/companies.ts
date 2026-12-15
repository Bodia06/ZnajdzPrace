import { and, count, desc, eq } from 'drizzle-orm'
import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { z } from 'zod'
import { db } from '../db/index.js'
import { offers, users } from '../db/schema.js'
import { myOffersQuerySchema } from '../schemas/offers.js'
import { getObject } from '../storage/s3.js'
import { logoUrl } from '../storage/logo-url.js'

export const companiesRoutes = new Hono()

const COMPANY_OFFERS_PAGE_SIZE = 5

const companyParamsSchema = z.object({ ownerId: z.uuid() })
const logoParamsSchema = companyParamsSchema

companiesRoutes.get(
	'/:ownerId',
	describeRoute({
		summary: 'Get a public company profile',
		responses: {
			200: { description: 'Company details and the number of its visible offers.' },
			400: { description: 'Invalid company id.' },
			404: { description: 'Company not found.' }
		}
	}),
	validator('param', companyParamsSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid company id' }, 400)
	}),
	async (c) => {
		const { ownerId } = c.req.valid('param')

		const [company] = await db
			.select({
				id: users.id,
				name: users.companyName,
				nip: users.nip,
				description: users.companyDescription,
				website: users.companyWebsite,
				logoUpdatedAt: users.logoUpdatedAt,
				createdAt: users.createdAt
			})
			.from(users)
			.where(and(eq(users.id, ownerId), eq(users.role, 'employer')))
		if (!company) return c.json({ error: 'Company not found' }, 404)

		const [{ offersCount }] = await db
			.select({ offersCount: count() })
			.from(offers)
			.where(and(eq(offers.ownerId, ownerId), eq(offers.hidden, false)))

		return c.json({
			id: company.id,
			name: company.name ?? '',
			nip: company.nip,
			description: company.description,
			website: company.website,
			logoUrl: logoUrl(company.id, company.logoUpdatedAt),
			createdAt: company.createdAt,
			offersCount
		})
	}
)

companiesRoutes.get(
	'/:ownerId/offers',
	describeRoute({
		summary: 'List the visible offers of a company',
		responses: {
			200: { description: 'One page of the company’s visible offers, newest first.' },
			400: { description: 'Invalid company id.' }
		}
	}),
	validator('param', companyParamsSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid company id' }, 400)
	}),
	validator('query', myOffersQuerySchema),
	async (c) => {
		const { ownerId } = c.req.valid('param')
		const { page } = c.req.valid('query')
		const visible = and(eq(offers.ownerId, ownerId), eq(offers.hidden, false))

		const [{ total }] = await db.select({ total: count() }).from(offers).where(visible)
		const totalPages = Math.max(1, Math.ceil(total / COMPANY_OFFERS_PAGE_SIZE))
		const current = Math.min(page, totalPages)

		const items = await db
			.select({
				id: offers.id,
				title: offers.title,
				company: offers.company,
				location: offers.location,
				contracts: offers.contracts,
				mode: offers.mode,
				levels: offers.levels,
				salaryContract: offers.salaryContract,
				salaryFrom: offers.salaryFrom,
				salaryTo: offers.salaryTo,
				tags: offers.tags,
				createdAt: offers.createdAt
			})
			.from(offers)
			.where(visible)
			.orderBy(desc(offers.createdAt), desc(offers.id))
			.limit(COMPANY_OFFERS_PAGE_SIZE)
			.offset((current - 1) * COMPANY_OFFERS_PAGE_SIZE)

		return c.json({ items, page: current, totalPages, total })
	}
)

companiesRoutes.get(
	'/:ownerId/logo',
	describeRoute({
		summary: 'Get a company logo',
		responses: {
			200: { description: 'The logo image. Cached for a year; the `v` query parameter busts the cache.' },
			400: { description: 'Invalid owner id.' },
			404: { description: 'The company has no logo.' }
		}
	}),
	validator('param', logoParamsSchema, (result, c) => {
		if (!result.success) return c.json({ error: 'Invalid owner id' }, 400)
	}),
	async (c) => {
		const { ownerId } = c.req.valid('param')
		const [owner] = await db.select({ logoKey: users.logoKey }).from(users).where(eq(users.id, ownerId))
		const logo = owner?.logoKey ? await getObject(owner.logoKey) : null
		if (!logo) return c.json({ error: 'Logo not found' }, 404)

		c.header('Content-Type', logo.contentType)
		c.header('Cache-Control', 'public, max-age=31536000, immutable')
		c.header('X-Content-Type-Options', 'nosniff')
		if (logo.contentLength !== undefined) c.header('Content-Length', String(logo.contentLength))
		return c.body(logo.body)
	}
)
