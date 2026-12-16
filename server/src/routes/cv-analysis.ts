import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { analyzeCv, CvAnalysisError, type CvAnalysisFailure, type OfferContext } from '../ai/cv-analysis.js'
import { findOfferContext } from '../ai/offer-context.js'
import { takeAnalysisSlot } from '../ai/rate-limit.js'
import { requireAllowedOrigin } from '../auth/origin.js'
import { requireCvAnalyst, type AuthEnv } from '../auth/require-role.js'
import { cvBodyLimit, readCvFile } from '../uploads/cv-file.js'

const FAILURES = {
	unreadable: { status: 422, error: 'CV is unreadable' },
	not_cv: { status: 422, error: 'File is not a CV' },
	not_configured: { status: 503, error: 'CV analysis is unavailable' },
	busy: { status: 503, error: 'CV analysis is busy' },
	timeout: { status: 504, error: 'CV analysis timed out' },
	unavailable: { status: 502, error: 'CV analysis is unavailable' }
} as const satisfies Record<CvAnalysisFailure, { status: 422 | 502 | 503 | 504; error: string }>

export const cvAnalysisRoutes = new Hono<AuthEnv>()

cvAnalysisRoutes.use('*', requireAllowedOrigin, requireCvAnalyst)

cvAnalysisRoutes.post(
	'/',
	describeRoute({
		summary: 'Analyze a PDF CV with AI, optionally against a job offer (offerId). The file is not stored.',
		responses: {
			200: { description: 'Score, summary, strengths, missing requirements and tips.' },
			400: { description: 'Missing CV.' },
			401: { description: 'No valid session.' },
			403: { description: 'Only candidates can analyze a CV.' },
			404: { description: 'Offer not found or hidden.' },
			413: { description: 'CV is too large.' },
			415: { description: 'CV must be a PDF.' },
			422: { description: 'CV is unreadable or the file is not a CV.' },
			429: { description: 'Too many analyses for this user.' },
			502: { description: 'AI service failed.' },
			503: { description: 'AI service is busy or not configured.' },
			504: { description: 'AI service timed out.' }
		}
	}),
	cvBodyLimit,
	async (c) => {
		const form = await c.req.parseBody().catch(() => null)
		const cv = await readCvFile(form?.file)
		if (!cv.ok) return c.json({ error: cv.error }, cv.status)

		let offer: OfferContext | undefined
		if (form?.offerId !== undefined) {
			const found = await findOfferContext(form.offerId)
			if (!found) return c.json({ error: 'Offer not found', details: 'offer_not_found' }, 404)
			offer = found
		}

		if (!takeAnalysisSlot(c.get('userId'))) return c.json({ error: 'Too many analyses' }, 429)

		try {
			return c.json(await analyzeCv(cv.bytes, offer))
		} catch (error) {
			const reason = error instanceof CvAnalysisError ? error.reason : 'unavailable'
			const upstreamStatus = error instanceof CvAnalysisError ? error.upstreamStatus : undefined
			if (reason !== 'unreadable' && reason !== 'not_cv') {
				console.error('CV analysis failed', { reason, upstreamStatus })
			}

			const failure = FAILURES[reason]
			return c.json({ error: failure.error, details: reason }, failure.status)
		}
	}
)
