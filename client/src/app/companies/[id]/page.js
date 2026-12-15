import Company from '@/components/features/company'
import NotFound from '@/components/features/not-found'
import { COMPANY_DATA, HTTP_STATUS, LINKS } from '@/constants'
import { parsePageParam } from '@/lib/pagination'
import { getCompany, getCompanyOffers } from '@/services/api/offers'
import { toOffers } from '@/services/sources/offersAdapter'

export const metadata = {
	title: COMPANY_DATA.meta
}

const isMissing = (error) =>
	error.status === HTTP_STATUS.notFound || error.status === HTTP_STATUS.badRequest

export default async function CompanyPage({ params, searchParams }) {
	const { id } = await params
	const page = parsePageParam(await searchParams, 'page')
	const base = `${LINKS.COMPANIES}/${id}`

	const company = await getCompany(id, { cache: 'no-store' }).catch((error) => {
		if (isMissing(error)) return null
		throw error
	})
	if (!company) return <NotFound />

	const offers = await getCompanyOffers(id, page, { cache: 'no-store' })
		.then((data) => ({ ...data, items: toOffers(data.items) }))
		.catch(() => null)

	const pageHref = (number) => (number === 1 ? base : `${base}?page=${number}`)

	return (
		<div className='mx-auto flex max-w-360 flex-col gap-4 px-2 pt-2 pb-14 sm:gap-6 sm:px-6 sm:pt-4 sm:pb-20 xl:px-20'>
			<Company
				company={company}
				offers={offers}
				labels={COMPANY_DATA}
				pageHref={pageHref}
				retryHref={page === 1 ? base : `${base}?page=${page}`}
			/>
		</div>
	)
}
