import HistoryRow from './HistoryRow'
import Pagination from '@/components/ui/Pagination'
import { APPLICATION_HISTORY_DATA, LINKS } from '@/constants'
import { groupByMonth } from '@/lib/applications'
import { buildPagination, paginate } from '@/lib/pagination'

const { pageSize, pagination } = APPLICATION_HISTORY_DATA

const hrefTo = (number) =>
	number > 1 ? `${LINKS.MY_APPLICATIONS}?page=${number}` : LINKS.MY_APPLICATIONS

export default function HistoryTimeline({ applications, page, now }) {
	const { items, page: current, totalPages } = paginate(applications, page, pageSize)
	const { pages, compactPages, prevHref, nextHref } = buildPagination(current, totalPages, hrefTo)

	return (
		<>
			<div className='flex flex-col gap-5 sm:gap-8'>
				{groupByMonth(items).map((group) => (
					<section
						key={group.key}
						aria-labelledby={`month-${group.key}`}
						className='flex flex-col gap-2.5 sm:gap-4'
					>
						<h3
							id={`month-${group.key}`}
							className='flex items-center gap-3 px-1 text-xs font-bold tracking-wide text-ink/70 uppercase sm:text-sm'
						>
							{group.label}
							<span aria-hidden='true' className='h-px flex-1 bg-ink/10' />
							<span className='rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-ink ring-1 ring-ink/10'>
								{group.items.length}
							</span>
						</h3>
						<ul className='flex flex-col gap-3 sm:gap-4'>
							{group.items.map((application) => (
								<li key={application.id}>
									<HistoryRow application={application} now={now} />
								</li>
							))}
						</ul>
					</section>
				))}
			</div>
			{totalPages > 1 && (
				<Pagination
					labels={pagination}
					pages={pages}
					compactPages={compactPages}
					prevHref={prevHref}
					nextHref={nextHref}
					className='mt-2 self-center sm:mt-4'
				/>
			)}
		</>
	)
}
