'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AUTH_ROLES } from '@/constants'
import { selectUser } from '@/store/slices/authSlice'
import { favoritesLoaded, fetchFavorites } from '@/store/slices/favoritesSlice'

export default function FavoritesSync() {
	const dispatch = useDispatch()
	const user = useSelector(selectUser)
	const userId = user?.id ?? null
	const isCandidate = user?.role === AUTH_ROLES.candidate

	useEffect(() => {
		if (isCandidate) dispatch(fetchFavorites(userId))
		else dispatch(favoritesLoaded({ ownerId: userId, ids: [] }))
	}, [userId, isCandidate, dispatch])

	return null
}
