import ApplicationHistory from '@/components/features/application-history'
import { APPLICATION_HISTORY_DATA, OFFERS_RESULTS_DATA } from '@/constants'
import { parsePageParam } from '@/lib/pagination'

export const metadata = {
	title: APPLICATION_HISTORY_DATA.meta
}

export default async function MyApplicationsPage({ searchParams }) {
	const page = parsePageParam(await searchParams, OFFERS_RESULTS_DATA.pagination.name)

	return (
		<div className='mx-auto flex max-w-360 flex-col gap-4 px-2 pt-2 pb-14 sm:gap-6 sm:px-6 sm:pt-4 sm:pb-20 xl:px-20'>
			<ApplicationHistory page={page} />
		</div>
	)
}
