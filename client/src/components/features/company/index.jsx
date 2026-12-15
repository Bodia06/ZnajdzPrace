import CompanyAbout from './CompanyAbout'
import CompanyBanner from './CompanyBanner'
import FavoritesNotice from '@/components/features/favorites/FavoritesNotice'
import ResultsEmpty from '@/components/features/offers/OffersResults/ResultsEmpty'
import ResultsList from '@/components/features/offers/OffersResults/ResultsList'
import Pagination from '@/components/ui/Pagination'
import { LINKS, OFFERS_RESULTS_DATA } from '@/constants'
import { buildPagination } from '@/lib/pagination'

const COMPANY_TITLE_ID = 'company-title'

export default function Company({ company, offers, labels, pageHref, retryHref }) {
	const { items, page, totalPages } = offers ?? {}
	const { pages, compactPages, prevHref, nextHref } = offers
		? buildPagination(page, totalPages, pageHref)
		: {}

	let body
	if (!offers) {
		body = (
			<div className='flex flex-col items-center gap-4'>
				<ResultsEmpty title={labels.error.title} text={labels.error.text} />
				<a
					href={retryHref}
					className='rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110'
				>
					{labels.error.retry}
				</a>
			</div>
		)
	} else if (items.length === 0) {
		body = <FavoritesNotice {...labels.empty} href={LINKS.OFFERS} />
	} else {
		body = (
			<>
				<ResultsList items={items} filler={[]} labels={OFFERS_RESULTS_DATA.card} />
				{totalPages > 1 && (
					<Pagination
						labels={labels.pagination}
						pages={pages}
						compactPages={compactPages}
						prevHref={prevHref}
						nextHref={nextHref}
						className='mt-4 self-center sm:mt-6'
					/>
				)}
			</>
		)
	}

	return (
		<section
			aria-labelledby={COMPANY_TITLE_ID}
			className='flex min-w-0 flex-col gap-4 font-(family-name:--font-jakarta) sm:gap-6'
		>
			<CompanyBanner company={company} labels={labels} titleId={COMPANY_TITLE_ID} />
			<div className='grid min-w-0 items-start gap-4 sm:gap-6 lg:grid-cols-[22rem_minmax(0,1fr)]'>
				<CompanyAbout company={company} labels={labels} />
				<div className='flex min-w-0 flex-col gap-3 sm:gap-4'>
					<h3 className='flex items-center gap-2 text-xl font-extrabold text-ink sm:text-2xl'>
						<span aria-hidden='true' className='h-6 w-1 rounded-full bg-accent' />
						{labels.offersTitle}
					</h3>
					{body}
				</div>
			</div>
		</section>
	)
}
