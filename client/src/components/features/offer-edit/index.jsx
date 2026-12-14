'use client'

import { useEffect, useState } from 'react'
import OfferCreate from '@/components/features/offer-create'
import FavoritesNotice from '@/components/features/favorites/FavoritesNotice'
import { AUTH_ROLES, HTTP_STATUS, LINKS, MY_OFFERS_DATA, OFFER_EDIT_DATA } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'
import { toOfferFormValues } from '@/lib/offerForm'
import { getMyOffer } from '@/services/api/offers'

const wrap = (children) => (
	<div className='mx-auto w-full max-w-4xl px-2 pt-2 pb-14 font-(family-name:--font-jakarta) sm:px-6 sm:pt-4 sm:pb-20'>
		{children}
	</div>
)

export default function OfferEdit({ id }) {
	const { user, ready } = useAuth()
	const [state, setState] = useState({ status: 'loading' })
	const isEmployer = user?.role === AUTH_ROLES.employer

	useEffect(() => {
		if (!isEmployer) return
		const controller = new AbortController()

		getMyOffer(id, { signal: controller.signal })
			.then((offer) => setState({ status: 'ready', offer }))
			.catch((error) => {
				if (controller.signal.aborted) return
				const missing = error.status === HTTP_STATUS.notFound || error.status === HTTP_STATUS.badRequest
				setState({ status: missing ? 'missing' : 'error' })
			})

		return () => controller.abort()
	}, [id, isEmployer])

	if (!ready || (isEmployer && state.status === 'loading')) {
		return wrap(
			<p role='status' className='py-12 text-center text-sm font-medium text-muted'>
				{OFFER_EDIT_DATA.loading}
			</p>
		)
	}

	if (!isEmployer) return wrap(<FavoritesNotice {...OFFER_EDIT_DATA.forbidden} href={LINKS.LOGIN} />)

	if (state.status === 'missing') {
		return wrap(<FavoritesNotice {...OFFER_EDIT_DATA.notFound} href={LINKS.OFFERS_MINE} />)
	}

	if (state.status === 'error') {
		return wrap(
			<FavoritesNotice
				title={MY_OFFERS_DATA.error.title}
				text={MY_OFFERS_DATA.error.text}
				action={OFFER_EDIT_DATA.notFound.action}
				href={LINKS.OFFERS_MINE}
			/>
		)
	}

	return <OfferCreate offerId={id} initialValues={toOfferFormValues(state.offer)} />
}
