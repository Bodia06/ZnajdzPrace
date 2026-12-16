'use client'

import { useMemo } from 'react'
import FavoritesBanner from './FavoritesBanner'
import LoadingNotice from '@/components/features/shared/LoadingNotice'
import Notice from '@/components/features/shared/Notice'
import RetryNotice from '@/components/features/shared/RetryNotice'
import ResultsList from '@/components/features/offers/OffersResults/ResultsList'
import Pagination from '@/components/ui/Pagination'
import { LINKS } from '@/constants'
import useFavorites from '@/hooks/offers/useFavorites'
import useOffers from '@/hooks/offers/useOffers'
import { getFavoritesPagination } from '@/lib/favoritesUrl'
import { paginate } from '@/lib/pagination'

const FAVORITES_TITLE_ID = 'favorites-title'

export default function Favorites({ content, page: requestedPage }) {
	const { favorites, results } = content
	const { offers, error: offersError, isLoading, reload: reloadOffers } = useOffers()
	const { user, ready, loaded, canFavorite, ids, error: favoritesError, reload: reloadFavorites } =
		useFavorites()
	const error = offersError || favoritesError
	const reload = () => {
		if (offersError) reloadOffers()
		if (favoritesError) reloadFavorites()
	}

	const saved = useMemo(() => {
		const byId = new Map(offers.map((offer) => [offer.id, offer]))
		return ids.flatMap((id) => byId.get(id) ?? [])
	}, [offers, ids])

	const waiting = !ready || (user && !loaded) || (user && canFavorite && isLoading)
	const showList = user && canFavorite && !waiting && !error && saved.length > 0

	let body
	if (waiting) {
		body = <LoadingNotice text={favorites.loading} />
	} else if (!user) {
		body = <Notice {...favorites.guest} href={LINKS.LOGIN} />
	} else if (!canFavorite) {
		body = <Notice {...favorites.employer} href={LINKS.OFFERS} />
	} else if (error) {
		body = <RetryNotice {...results.error} retryLabel={results.error.retry} onRetry={reload} />
	} else if (saved.length === 0) {
		body = <Notice {...favorites.empty} href={LINKS.OFFERS} />
	} else {
		const { pageSize, name } = results.pagination
		const { page, totalPages, items, filler } = paginate(saved, requestedPage, pageSize)
		const { pages, compactPages, prevHref, nextHref } = getFavoritesPagination(page, totalPages, name)

		body = (
			<>
				<ResultsList items={items} filler={filler} labels={results.card} />
				{totalPages > 1 && (
					<Pagination
						labels={results.pagination}
						pages={pages}
						compactPages={compactPages}
						prevHref={prevHref}
						nextHref={nextHref}
						className='mt-4 self-center sm:mt-6'
					/>
				)}
			</>
		)
	}

	return (
		<section
			aria-labelledby={FAVORITES_TITLE_ID}
			className='flex min-w-0 flex-col gap-4 font-(family-name:--font-jakarta) sm:gap-6'
		>
			<FavoritesBanner
				id={FAVORITES_TITLE_ID}
				title={favorites.title}
				description={favorites.description}
				count={showList ? saved.length : null}
				countLabels={favorites.count}
			/>
			<div className='mx-auto flex w-full min-w-0 max-w-4xl flex-col gap-3 sm:gap-4'>{body}</div>
		</section>
	)
}
