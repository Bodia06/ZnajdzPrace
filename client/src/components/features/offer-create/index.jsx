'use client'

import OfferCreateForm from './OfferCreateForm'
import OfferCreateTitle from './OfferCreateTitle'
import Steps from '@/components/ui/Steps'
import { OFFER_CREATE_DATA, OFFER_EDIT_DATA } from '@/constants'
import { useOfferCreateForm } from '@/hooks'

export default function OfferCreate({ offerId, initialValues }) {
	const form = useOfferCreateForm({ offerId, initialValues })
	const editing = Boolean(offerId)
	const { title, text } = editing ? OFFER_EDIT_DATA : OFFER_CREATE_DATA
	const { stepsLabel, stepDone } = OFFER_CREATE_DATA
	const nav = editing ? { ...OFFER_CREATE_DATA.nav, ...OFFER_EDIT_DATA.nav } : OFFER_CREATE_DATA.nav
	const messages = editing
		? { ...OFFER_CREATE_DATA.errors, ...OFFER_EDIT_DATA.errors }
		: OFFER_CREATE_DATA.errors

	return (
		<div className='mx-auto flex w-full max-w-4xl flex-col gap-4 px-2 pt-2 pb-14 font-(family-name:--font-jakarta) sm:gap-6 sm:px-6 sm:pt-4 sm:pb-20'>
			<OfferCreateTitle title={title} text={text} />
			<Steps label={stepsLabel} doneLabel={stepDone} steps={form.steps} />
			<OfferCreateForm form={form} nav={nav} messages={messages} />
		</div>
	)
}
