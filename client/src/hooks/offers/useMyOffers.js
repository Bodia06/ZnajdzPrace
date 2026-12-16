'use client'

import { useCallback, useEffect } from 'react'
import useRemoteResource from '@/hooks/common/useRemoteResource'
import { deleteOffer, getMyOffers, setOfferHidden, subscribeToMyOffers } from '@/services/api/offers'

export default function useMyOffers(page, enabled) {
	const load = useCallback((options) => getMyOffers(page, options), [page])
	const { status, data, reload, refresh, update } = useRemoteResource(load, enabled)

	useEffect(() => {
		if (!enabled) return
		return subscribeToMyOffers(refresh)
	}, [enabled, refresh])

	const toggleHidden = async (id, hidden) => {
		await setOfferHidden(id, hidden)
		update((current) => ({
			...current,
			items: current.items.map((item) => (item.id === id ? { ...item, hidden } : item))
		}))
	}

	const remove = async (id) => {
		await deleteOffer(id)
		reload()
	}

	return { status, data, reload, toggleHidden, remove }
}
