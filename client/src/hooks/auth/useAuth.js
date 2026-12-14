'use client'

import { useRouter } from 'next/navigation'
import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { LINKS } from '@/constants'
import { logout, selectAuthReady, selectUser } from '@/store/slices/authSlice'

export default function useAuth() {
	const router = useRouter()
	const dispatch = useDispatch()
	const user = useSelector(selectUser)
	const ready = useSelector(selectAuthReady)

	const signOut = useCallback(async () => {
		const result = await dispatch(logout())
		if (logout.fulfilled.match(result)) router.replace(LINKS.HOME)
	}, [dispatch, router])

	return { user, ready, signOut }
}
