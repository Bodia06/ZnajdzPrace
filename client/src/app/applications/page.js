import ReceivedApplications from '@/components/features/received-applications'
import { OFFERS_RESULTS_DATA, RECEIVED_APPLICATIONS_DATA } from '@/constants'
import { parsePageParam } from '@/lib/pagination'

export const metadata = {
	title: RECEIVED_APPLICATIONS_DATA.meta
}

export default async function ApplicationsPage({ searchParams }) {
	const page = parsePageParam(await searchParams, OFFERS_RESULTS_DATA.pagination.name)

	return (
		<div className='mx-auto flex max-w-360 flex-col gap-4 px-2 pt-2 pb-14 sm:gap-6 sm:px-6 sm:pt-4 sm:pb-20 xl:px-20'>
			<ReceivedApplications page={page} />
		</div>
	)
}
