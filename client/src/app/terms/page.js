import LegalPage from '@/components/features/legal/LegalPage'
import { TERMS_DATA } from '@/constants'

export const metadata = {
	title: TERMS_DATA.title
}

export default function TermsPage() {
	return <LegalPage id='terms-title' content={TERMS_DATA} />
}
