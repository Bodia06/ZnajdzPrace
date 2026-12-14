'use client'

import HeartIcon from '@/components/ui/icons/HeartIcon'
import useFavorites from '@/hooks/offers/useFavorites'

export default function SaveButton({ offerId, label }) {
	const { isFavorite, toggle, canFavorite } = useFavorites()
	const active = isFavorite(offerId)

	if (!canFavorite) return null

	return (
		<button
			type='button'
			onClick={() => toggle(offerId)}
			aria-pressed={active}
			aria-label={label}
			className={`flex size-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-bold ring-1 transition active:scale-95 sm:size-auto sm:h-12 sm:px-5 ${
				active
					? 'bg-primary-soft text-primary ring-primary/20'
					: 'bg-white text-ink ring-ink/10 hover:bg-primary-soft hover:text-primary'
			}`}
		>
			<HeartIcon filled={active} className='size-4' />
			<span className='hidden sm:inline'>{label}</span>
		</button>
	)
}
