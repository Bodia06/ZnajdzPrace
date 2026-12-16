import ApplicationHistory from '@/components/features/application-history'
import PageContainer from '@/components/ui/PageContainer'
import { APPLICATION_HISTORY_DATA, OFFERS_RESULTS_DATA } from '@/constants'
import { parsePageParam } from '@/lib/pagination'

export const metadata = {
	title: APPLICATION_HISTORY_DATA.meta
}

export default async function MyApplicationsPage({ searchParams }) {
	const page = parsePageParam(await searchParams, OFFERS_RESULTS_DATA.pagination.name)

	return (
		<PageContainer>
			<ApplicationHistory page={page} />
		</PageContainer>
	)
}
