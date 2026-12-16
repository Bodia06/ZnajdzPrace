'use client'

import { useEffect, useState } from 'react'
import OfferCreate from '@/components/features/offer-create'
import LoadingNotice from '@/components/features/shared/LoadingNotice'
import Notice from '@/components/features/shared/Notice'
import {
	AUTH_ROLES,
	HTTP_STATUS,
	LINKS,
	MY_OFFERS_DATA,
	OFFER_EDIT_DATA,
	RESOURCE_STATUS
} from '@/constants'
import useAuth from '@/hooks/auth/useAuth'
import { toOfferFormValues } from '@/lib/offerForm'
import { getMyOffer } from '@/services/api/offers'

const wrap = (children) => (
	<div className='mx-auto w-full max-w-4xl px-2 pt-2 pb-14 font-(family-name:--font-jakarta) sm:px-6 sm:pt-4 sm:pb-20'>
		{children}
	</div>
)

const statusFor = (error) =>
	error.status === HTTP_STATUS.notFound || error.status === HTTP_STATUS.badRequest
		? RESOURCE_STATUS.notFound
		: RESOURCE_STATUS.error

export default function OfferEdit({ id }) {
	const { user, ready } = useAuth()
	const [state, setState] = useState({ status: RESOURCE_STATUS.loading })
	const isEmployer = user?.role === AUTH_ROLES.employer

	useEffect(() => {
		if (!isEmployer) return
		const controller = new AbortController()

		getMyOffer(id, { signal: controller.signal })
			.then((offer) => setState({ status: RESOURCE_STATUS.ready, offer }))
			.catch((error) => {
				if (!controller.signal.aborted) setState({ status: statusFor(error) })
			})

		return () => controller.abort()
	}, [id, isEmployer])

	if (!ready || (isEmployer && state.status === RESOURCE_STATUS.loading)) {
		return wrap(<LoadingNotice text={OFFER_EDIT_DATA.loading} />)
	}

	if (!isEmployer) return wrap(<Notice {...OFFER_EDIT_DATA.forbidden} href={LINKS.LOGIN} />)

	if (state.status === RESOURCE_STATUS.notFound) {
		return wrap(<Notice {...OFFER_EDIT_DATA.notFound} href={LINKS.OFFERS_MINE} />)
	}

	if (state.status === RESOURCE_STATUS.error) {
		return wrap(
			<Notice
				title={MY_OFFERS_DATA.error.title}
				text={MY_OFFERS_DATA.error.text}
				action={OFFER_EDIT_DATA.notFound.action}
				href={LINKS.OFFERS_MINE}
			/>
		)
	}

	return <OfferCreate offerId={id} initialValues={toOfferFormValues(state.offer)} />
}
