import LegalPage from '@/components/features/legal/LegalPage'
import { PRIVACY_DATA } from '@/constants'

export const metadata = {
	title: PRIVACY_DATA.title
}

export default function PrivacyPolicyPage() {
	return <LegalPage id='privacy-title' content={PRIVACY_DATA} />
}
