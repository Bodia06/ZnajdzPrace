import Favorites from '@/components/features/favorites'
import PageContainer from '@/components/ui/PageContainer'
import { FAVORITES_DATA } from '@/constants'
import { parsePageParam } from '@/lib/pagination'
import { getOffersPageContent } from '@/services/sources/offers'

export const metadata = {
	title: 'Ulubione oferty'
}

export default async function FavoritesPage({ searchParams }) {
	const { results } = await getOffersPageContent()
	const page = parsePageParam(await searchParams, results.pagination.name)

	return (
		<PageContainer>
			<Favorites content={{ favorites: FAVORITES_DATA, results }} page={page} />
		</PageContainer>
	)
}
