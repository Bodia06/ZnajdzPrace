'use client'

import HeartIcon from '@/components/ui/icons/HeartIcon'
import useFavorites from '@/hooks/offers/useFavorites'

export default function FavoriteButton({ offerId, addLabel, removeLabel }) {
	const { isFavorite, toggle, canFavorite } = useFavorites()
	const active = isFavorite(offerId)

	if (!canFavorite) return null

	return (
		<button
			type='button'
			onClick={() => toggle(offerId)}
			aria-pressed={active}
			aria-label={active ? removeLabel : addLabel}
			className={`flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full ring-1 transition active:scale-90 ${
				active
					? 'bg-primary-soft text-primary ring-primary/20'
					: 'bg-white text-ink ring-ink/10 hover:bg-primary-soft hover:text-primary'
			}`}
		>
			<HeartIcon filled={active} />
		</button>
	)
}
