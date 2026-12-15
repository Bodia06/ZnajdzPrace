import Link from 'next/link'
import { LINKS } from '@/constants'

export default function ApplyGate({ signedIn, labels }) {
	if (signedIn) {
		return (
			<p className='mt-4 rounded-2xl bg-page px-4 py-3 text-sm font-semibold text-ink/80'>{labels.employerText}</p>
		)
	}

	return (
		<>
			<p className='mt-4 text-sm font-semibold text-ink/80'>{labels.loginText}</p>
			<Link
				href={LINKS.LOGIN}
				className='mt-3 inline-flex w-full justify-center rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110'
			>
				{labels.login}
			</Link>
		</>
	)
}
