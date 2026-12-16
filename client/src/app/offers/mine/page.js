import MyOffers from '@/components/features/my-offers'
import PageContainer from '@/components/ui/PageContainer'
import { MY_OFFERS_DATA, OFFERS_RESULTS_DATA } from '@/constants'
import { parsePageParam } from '@/lib/pagination'

export const metadata = {
	title: MY_OFFERS_DATA.meta
}

export default async function MyOffersPage({ searchParams }) {
	const page = parsePageParam(await searchParams, OFFERS_RESULTS_DATA.pagination.name)

	return (
		<PageContainer>
			<MyOffers key={page} page={page} />
		</PageContainer>
	)
}
