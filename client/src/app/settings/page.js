import Settings from '@/components/features/settings'
import { SETTINGS_DATA } from '@/constants'

export const metadata = {
	title: SETTINGS_DATA.meta
}

export default function SettingsPage() {
	return (
		<div className='mx-auto flex max-w-360 flex-col gap-4 px-2 pt-2 pb-14 sm:gap-6 sm:px-6 sm:pt-4 sm:pb-20 xl:px-20'>
			<Settings />
		</div>
	)
}
