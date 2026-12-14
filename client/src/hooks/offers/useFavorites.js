'use client'

import { useRouter } from 'next/navigation'
import { useCallback, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AUTH_ROLES, LINKS } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'
import {
	fetchFavorites,
	selectFavoriteIds,
	selectFavoritesError,
	selectFavoritesOwner,
	toggleFavorite
} from '@/store/slices/favoritesSlice'

export default function useFavorites() {
	const router = useRouter()
	const dispatch = useDispatch()
	const { user, ready } = useAuth()
	const ids = useSelector(selectFavoriteIds)
	const ownerId = useSelector(selectFavoritesOwner)
	const error = useSelector(selectFavoritesError)

	const canFavorite = !user || user.role === AUTH_ROLES.candidate
	const userId = user?.id ?? null
	const loaded = ready && ownerId === userId
	const set = useMemo(() => new Set(ids), [ids])

	const toggle = useCallback(
		(id) => {
			if (!userId) return router.push(LINKS.LOGIN)
			if (loaded && canFavorite) dispatch(toggleFavorite(id))
		},
		[userId, loaded, canFavorite, router, dispatch]
	)

	const reload = useCallback(() => {
		if (userId && canFavorite) dispatch(fetchFavorites(userId))
	}, [userId, canFavorite, dispatch])

	return { user, ready, loaded, canFavorite, ids, error, reload, isFavorite: (id) => set.has(id), toggle }
}
