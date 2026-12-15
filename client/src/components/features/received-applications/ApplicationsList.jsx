import ApplicationRow from './ApplicationRow'
import Pagination from '@/components/ui/Pagination'
import { LINKS, RECEIVED_APPLICATIONS_DATA } from '@/constants'
import { isFresh } from '@/lib/applications'
import { buildPagination, paginate } from '@/lib/pagination'

const { pageSize, pagination } = RECEIVED_APPLICATIONS_DATA

const hrefTo = (number) => (number > 1 ? `${LINKS.APPLICATIONS}?page=${number}` : LINKS.APPLICATIONS)

export default function ApplicationsList({ applications, page, now }) {
	const { items, page: current, totalPages } = paginate(applications, page, pageSize)
	const { pages, compactPages, prevHref, nextHref } = buildPagination(current, totalPages, hrefTo)

	return (
		<>
			<ul className='flex flex-col gap-3 sm:gap-4 xl:gap-0 xl:divide-y xl:divide-ink/5 xl:overflow-hidden xl:rounded-3xl xl:bg-white xl:shadow-[0_8px_30px_rgba(14,15,26,0.05)] xl:ring-1 xl:ring-ink/5'>
				{items.map((application) => (
					<li key={application.id}>
						<ApplicationRow application={application} fresh={isFresh(application, now)} />
					</li>
				))}
			</ul>
			{totalPages > 1 && (
				<Pagination
					labels={pagination}
					pages={pages}
					compactPages={compactPages}
					prevHref={prevHref}
					nextHref={nextHref}
					className='mt-2 self-center'
				/>
			)}
		</>
	)
}
