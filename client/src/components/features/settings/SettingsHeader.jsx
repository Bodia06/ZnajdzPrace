import SettingsIcon from '@/components/ui/icons/SettingsIcon'
import { AUTH_ROLES, SETTINGS_DATA } from '@/constants'

function identityOf(account) {
	if (account.role === AUTH_ROLES.employer) return account.companyName ?? ''
	return [account.firstName, account.lastName].filter(Boolean).join(' ')
}

export default function SettingsHeader({ id, account }) {
	const name = account ? identityOf(account) : ''

	return (
		<header className='dot-grid relative flex flex-col gap-5 overflow-hidden rounded-3xl bg-ink px-4 py-5 text-white sm:rounded-4xl sm:px-8 sm:py-8 md:flex-row md:items-center md:justify-between md:gap-6 lg:px-12 lg:py-10'>
			<div className='min-w-0'>
				<div className='flex items-center gap-3 sm:gap-4'>
					<span className='flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-[0_8px_24px_rgba(87,83,240,0.45)] sm:size-14 sm:rounded-2xl lg:size-16'>
						<SettingsIcon className='size-5 sm:size-7 lg:size-8' />
					</span>
					<h1
						id={id}
						className='min-w-0 text-2xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl'
					>
						{SETTINGS_DATA.title}
					</h1>
				</div>
				<p className='mt-3 text-sm font-medium text-white/70 sm:text-base'>
					{SETTINGS_DATA.description}
				</p>
			</div>

			{account && (
				<div className='flex w-full min-w-0 items-center gap-3 rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 md:w-auto md:max-w-sm'>
					{account.role === AUTH_ROLES.employer && account.logoUrl ? (
						// eslint-disable-next-line @next/next/no-img-element
						<img
							src={`/api${account.logoUrl}`}
							alt=''
							className='size-12 shrink-0 rounded-xl bg-white object-contain ring-1 ring-white/20'
						/>
					) : (
						<span
							aria-hidden='true'
							className='flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-xl font-extrabold text-ink'
						>
							{(name || account.email).charAt(0).toUpperCase()}
						</span>
					)}
					<div className='min-w-0'>
						<p className='truncate text-sm font-extrabold'>{name || account.email}</p>
						<p className='truncate text-xs font-medium text-white/70'>{account.email}</p>
						<span className='mt-1.5 inline-block rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide text-accent uppercase'>
							{SETTINGS_DATA.roles[account.role]}
						</span>
					</div>
				</div>
			)}
		</header>
	)
}
