import OffersResultsLoader from './OffersResultsLoader'
import { getOffers } from '@/services/api/offers'

export default async function OffersResultsData(props) {
	const initialOffers = await getOffers({ cache: 'no-store' }).catch(() => undefined)

	return <OffersResultsLoader initialOffers={initialOffers} {...props} />
}
