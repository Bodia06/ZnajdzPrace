import ReceivedApplications from '@/components/features/received-applications'
import PageContainer from '@/components/ui/PageContainer'
import { OFFERS_RESULTS_DATA, RECEIVED_APPLICATIONS_DATA } from '@/constants'
import { parsePageParam } from '@/lib/pagination'

export const metadata = {
	title: RECEIVED_APPLICATIONS_DATA.meta
}

export default async function ApplicationsPage({ searchParams }) {
	const page = parsePageParam(await searchParams, OFFERS_RESULTS_DATA.pagination.name)

	return (
		<PageContainer>
			<ReceivedApplications page={page} />
		</PageContainer>
	)
}
