import Favorites from '@/components/features/favorites'
import { FAVORITES_DATA } from '@/constants'
import { parseFavoritesPage } from '@/lib/favoritesUrl'
import { getOffersPageContent } from '@/services/sources/offers'

export const metadata = {
	title: 'Ulubione oferty'
}

export default async function FavoritesPage({ searchParams }) {
	const { results } = await getOffersPageContent()
	const page = parseFavoritesPage(await searchParams, results.pagination.name)

	return (
		<div className='mx-auto flex max-w-360 flex-col gap-4 px-2 pt-2 pb-14 sm:gap-6 sm:px-6 sm:pt-4 sm:pb-20 xl:px-20'>
			<Favorites content={{ favorites: FAVORITES_DATA, results }} page={page} />
		</div>
	)
}
