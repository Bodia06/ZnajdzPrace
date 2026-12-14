'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { subscribeToOffers } from '@/services/api/offers'

export default function OfferLiveRefresh() {
	const router = useRouter()

	useEffect(() => subscribeToOffers(() => router.refresh()), [router])

	return null
}
