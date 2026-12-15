'use client'

import { useEffect, useState } from 'react'
import CompanyProfileForm from './CompanyProfileForm'
import DeleteAccount from './DeleteAccount'
import EmailForm from './EmailForm'
import PasswordForm from './PasswordForm'
import ProfileForm from './ProfileForm'
import SettingsHeader from './SettingsHeader'
import SettingsNav from './SettingsNav'
import ResultsEmpty from '@/components/features/offers/OffersResults/ResultsEmpty'
import AlertIcon from '@/components/ui/icons/AlertIcon'
import BuildingIcon from '@/components/ui/icons/BuildingIcon'
import LockIcon from '@/components/ui/icons/LockIcon'
import MailIcon from '@/components/ui/icons/MailIcon'
import UserIcon from '@/components/ui/icons/UserIcon'
import { AUTH_ROLES, SETTINGS_DATA, SETTINGS_IDS } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'
import { getAccount } from '@/services/api/account'

const TITLE_ID = 'settings-title'
const { nav } = SETTINGS_DATA

function navItems(isEmployer) {
	return [
		{ id: SETTINGS_IDS.profile, label: nav.profile, icon: <UserIcon className='size-4' /> },
		...(isEmployer
			? [{ id: SETTINGS_IDS.company, label: nav.company, icon: <BuildingIcon className='size-4' /> }]
			: []),
		{ id: SETTINGS_IDS.email, label: nav.email, icon: <MailIcon className='size-4' /> },
		{ id: SETTINGS_IDS.password, label: nav.password, icon: <LockIcon className='size-4' /> },
		{ id: SETTINGS_IDS.danger, label: nav.danger, icon: <AlertIcon className='size-4' />, danger: true }
	]
}

export default function Settings() {
	const { user, ready } = useAuth()
	const userId = user?.id
	const [state, setState] = useState({ status: 'loading' })
	const [version, setVersion] = useState(0)
	const [active, setActive] = useState(SETTINGS_IDS.profile)

	useEffect(() => {
		if (!userId) return
		const controller = new AbortController()

		getAccount({ signal: controller.signal })
			.then((account) => setState({ status: 'ready', account }))
			.catch(() => {
				if (!controller.signal.aborted) setState({ status: 'error' })
			})

		return () => controller.abort()
	}, [userId, version])

	const reload = () => {
		setState({ status: 'loading' })
		setVersion((current) => current + 1)
	}

	const merge = (patch) =>
		setState((current) =>
			current.status === 'ready' ? { ...current, account: { ...current.account, ...patch } } : current
		)

	const account = state.status === 'ready' ? state.account : null
	const isEmployer = account?.role === AUTH_ROLES.employer

	let body
	if (!ready || !userId || state.status === 'loading') {
		body = (
			<p role='status' className='py-12 text-center text-sm font-medium text-muted'>
				{SETTINGS_DATA.loading}
			</p>
		)
	} else if (state.status === 'error') {
		body = (
			<div className='flex flex-col items-center gap-4'>
				<ResultsEmpty title={SETTINGS_DATA.error.title} text={SETTINGS_DATA.error.text} />
				<button
					type='button'
					onClick={reload}
					className='cursor-pointer rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110'
				>
					{SETTINGS_DATA.error.retry}
				</button>
			</div>
		)
	} else {
		body = (
			<div className='grid items-start gap-4 sm:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)]'>
				<SettingsNav
					label={nav.label}
					items={navItems(isEmployer)}
					active={active}
					onSelect={setActive}
				/>
				<div key={active} className='min-w-0 max-w-3xl motion-safe:animate-fade-in'>
					{active === SETTINGS_IDS.profile && <ProfileForm account={account} onSaved={merge} />}
					{active === SETTINGS_IDS.company && isEmployer && (
						<CompanyProfileForm account={account} onSaved={merge} />
					)}
					{active === SETTINGS_IDS.email && <EmailForm account={account} onSaved={merge} />}
					{active === SETTINGS_IDS.password && <PasswordForm />}
					{active === SETTINGS_IDS.danger && <DeleteAccount />}
				</div>
			</div>
		)
	}

	return (
		<section
			aria-labelledby={TITLE_ID}
			className='flex min-w-0 flex-col gap-4 font-(family-name:--font-jakarta) sm:gap-6'
		>
			<SettingsHeader id={TITLE_ID} account={account} />
			{body}
		</section>
	)
}
