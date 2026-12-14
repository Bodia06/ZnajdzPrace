import OfferEdit from '@/components/features/offer-edit'
import { OFFER_EDIT_DATA } from '@/constants'

export const metadata = {
	title: OFFER_EDIT_DATA.meta
}

export default async function OfferEditPage({ params }) {
	const { id } = await params

	return <OfferEdit id={id} />
}
