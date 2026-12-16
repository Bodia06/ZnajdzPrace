import Link from 'next/link'
import { LINKS } from '@/constants/layout/links'

export default function OfferChip({ offer, clearLabel }) {
	return (
		<div className='flex items-center gap-3 rounded-2xl bg-primary-soft/60 py-2 pr-2 pl-4'>
			<div className='min-w-0 flex-1'>
				<p className='truncate text-sm font-extrabold text-ink' title={offer.title}>
					{offer.title}
				</p>
				<p className='truncate text-xs font-medium text-muted'>{offer.company}</p>
			</div>
			<Link
				href={LINKS.ANALYSIS}
				aria-label={clearLabel}
				title={clearLabel}
				className='flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-xl leading-none text-muted transition hover:text-ink'
			>
				<span aria-hidden='true'>×</span>
			</Link>
		</div>
	)
}
