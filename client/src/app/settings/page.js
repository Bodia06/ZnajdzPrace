import Settings from '@/components/features/settings'
import PageContainer from '@/components/ui/PageContainer'
import { SETTINGS_DATA } from '@/constants'

export const metadata = {
	title: SETTINGS_DATA.meta
}

export default function SettingsPage() {
	return (
		<PageContainer>
			<Settings />
		</PageContainer>
	)
}
