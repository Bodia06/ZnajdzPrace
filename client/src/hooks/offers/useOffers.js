'use client'

import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { REQUEST_STATUS } from '@/constants'
import { toOffers } from '@/services/sources/offersAdapter'
import { subscribeToOffers } from '@/services/api/offers'
import {
	fetchOffers,
	selectOffers,
	selectOffersLoaded,
	selectOffersError,
	selectOffersStatus
} from '@/store/slices/offersSlice'

export default function useOffers(initialItems) {
	const dispatch = useDispatch()
	const storeItems = useSelector(selectOffers)
	const status = useSelector(selectOffersStatus)
	const storeError = useSelector(selectOffersError)
	const loaded = useSelector(selectOffersLoaded)
	const hasInitial = initialItems !== undefined
	const [live, setLive] = useState(false)

	const items = hasInitial && !live ? initialItems : storeItems
	const error = hasInitial && !live ? null : storeError
	const offers = useMemo(() => toOffers(items), [items])

	const refresh = () =>
		dispatch(fetchOffers()).then((action) => {
			if (fetchOffers.fulfilled.match(action)) setLive(true)
		})

	useEffect(() => {
		if (!hasInitial) dispatch(fetchOffers())
	}, [dispatch, hasInitial])

	useEffect(() => {
		return subscribeToOffers(() => {
			dispatch(fetchOffers()).then((action) => {
				if (fetchOffers.fulfilled.match(action)) setLive(true)
			})
		})
	}, [dispatch])

	return {
		offers,
		error,
		isLoading:
			!hasInitial && !loaded && (status === REQUEST_STATUS.idle || status === REQUEST_STATUS.loading),
		reload: refresh
	}
}
