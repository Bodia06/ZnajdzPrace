import Link from 'next/link'
import RoleGate from '@/components/features/auth/RoleGate'
import UnreadBadge from '@/components/layout/Header/UnreadBadge'
import UserMenuTile from '@/components/layout/Header/UserMenu/UserMenuTile'
import BriefcaseIcon from '@/components/ui/icons/BriefcaseIcon'
import DocumentIcon from '@/components/ui/icons/DocumentIcon'
import HeartIcon from '@/components/ui/icons/HeartIcon'
import LogoutIcon from '@/components/ui/icons/LogoutIcon'
import MailIcon from '@/components/ui/icons/MailIcon'
import PlusIcon from '@/components/ui/icons/PlusIcon'
import SettingsIcon from '@/components/ui/icons/SettingsIcon'
import { LOGOUT_LABEL, USER_MENU } from '@/constants'

const ITEM_ICONS = {
	'offer-new': <PlusIcon className='size-4' />,
	'offers-mine': <BriefcaseIcon className='size-4' />,
	applications: <DocumentIcon className='size-4' />,
	'my-applications': <DocumentIcon className='size-4' />,
	favorites: <HeartIcon className='size-4' />,
	messages: <MailIcon className='size-4' />,
	settings: <SettingsIcon className='size-4' />
}

const ROW =
	'group flex w-full cursor-pointer items-center gap-3 rounded-2xl px-2.5 py-2 text-left text-sm font-semibold text-ink transition-colors hover:bg-primary-soft hover:text-primary focus-visible:bg-primary-soft'

export default function UserMenuItems({ onNavigate, onSignOut }) {
	return (
		<>
			{USER_MENU.items.map((item) => (
				<RoleGate key={item.id} role={item.role}>
					<li>
						<Link href={item.link} onClick={onNavigate} className={ROW}>
							<UserMenuTile accent={item.accent}>{ITEM_ICONS[item.id]}</UserMenuTile>
							{item.name}
							{item.id === 'messages' && <UnreadBadge className='ml-auto' />}
						</Link>
					</li>
				</RoleGate>
			))}
			<li aria-hidden='true' className='mx-2.5 my-1 h-px bg-ink/6' />
			<li>
				<button type='button' onClick={onSignOut} className={ROW}>
					<UserMenuTile>
						<LogoutIcon className='size-4' />
					</UserMenuTile>
					{LOGOUT_LABEL}
				</button>
			</li>
		</>
	)
}
