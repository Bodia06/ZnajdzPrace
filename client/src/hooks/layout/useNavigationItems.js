'use client'

import { NAVIGATION_ITEMS } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'

export default function useNavigationItems(items = NAVIGATION_ITEMS) {
	const { user } = useAuth()

	return items.filter((item) => !item.hiddenFor || item.hiddenFor !== user?.role)
}
