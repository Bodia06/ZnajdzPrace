import ApplicationsList from './ApplicationsList'
import ApplicationsToolbar from './ApplicationsToolbar'
import OfferNav from './OfferNav'
import ResultsEmpty from '@/components/features/offers/OffersResults/ResultsEmpty'
import { RECEIVED_APPLICATIONS_DATA } from '@/constants'

const { toolbar, noResults } = RECEIVED_APPLICATIONS_DATA

export default function ApplicationsBoard({ total, filters, page, now }) {
	const { query, offer, sort, offers, filtered, filtersActive, changeQuery, changeOffer, changeSort, clear } =
		filters

	return (
		<div className='grid items-start gap-2 sm:gap-6 lg:grid-cols-[260px_minmax(0,1fr)]'>
			<OfferNav
				labels={toolbar}
				offers={offers}
				total={total}
				offer={offer}
				onOffer={changeOffer}
				filtersActive={filtersActive}
				onClear={clear}
			/>
			<div className='flex min-w-0 flex-col gap-2 sm:gap-4'>
				<ApplicationsToolbar
					labels={toolbar}
					query={query}
					onQuery={changeQuery}
					sort={sort}
					onSort={changeSort}
				/>
				{filtered.length === 0 ? (
					<ResultsEmpty title={noResults.title} text={noResults.text} />
				) : (
					<ApplicationsList applications={filtered} page={page} now={now} />
				)}
			</div>
		</div>
	)
}
