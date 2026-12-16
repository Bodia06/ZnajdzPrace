import CvAnalysis from '@/components/features/cv-analysis'
import { HTTP_STATUS } from '@/constants'
import { CV_ANALYSIS_DATA } from '@/constants/analysis/content'
import { getOffer } from '@/services/api/offers'

export const metadata = {
	title: CV_ANALYSIS_DATA.meta
}

async function findOffer(id) {
	try {
		const { title, company } = await getOffer(id)
		return { id, title, company }
	} catch (error) {
		if (error.status === HTTP_STATUS.notFound || error.status === HTTP_STATUS.badRequest)
			return null
		throw error
	}
}

export default async function CvAnalysisPage({ searchParams }) {
	const { offer: param } = await searchParams
	const id = typeof param === 'string' && param ? param : null
	const offer = id ? await findOffer(id) : null

	return (
		<CvAnalysis key={offer?.id ?? 'general'} offer={offer} offerMissing={Boolean(id && !offer)} />
	)
}
