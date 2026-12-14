'use client'

import Link from 'next/link'
import { useState } from 'react'
import HeartIcon from '@/components/ui/icons/HeartIcon'
import { LINKS } from '@/constants'
import { formatDate, pluralizePl } from '@/lib/format'

const PILL =
	'inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full px-4 text-sm font-bold whitespace-nowrap ring-1 transition active:scale-95 disabled:cursor-wait disabled:opacity-60 sm:min-h-10 sm:w-auto'
const NEUTRAL = `${PILL} bg-white text-ink ring-ink/10 hover:bg-primary-soft hover:text-primary`
const DANGER = `${PILL} bg-white text-red-700 ring-red-200 hover:bg-red-50`

export default function MyOfferRow({ offer, labels, onToggleHidden, onRemove }) {
	const { id, title, company, location, validUntil, hidden, savedCount, createdAt } = offer
	const [busy, setBusy] = useState(false)
	const [confirming, setConfirming] = useState(false)
	const [failed, setFailed] = useState(false)

	const run = async (action) => {
		setBusy(true)
		setFailed(false)
		try {
			await action()
		} catch {
			setFailed(true)
			setBusy(false)
		}
	}

	return (
		<article
			className={`flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-[0_8px_30px_rgba(14,15,26,0.05)] ring-1 ring-ink/5 transition sm:p-5 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:p-6 ${
				hidden ? 'bg-white/70' : ''
			}`}
		>
			<div className='flex min-w-0 flex-1 flex-col gap-2'>
				<div className='flex flex-wrap items-center gap-x-3 gap-y-1.5'>
					<span
						className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide whitespace-nowrap ${
							hidden ? 'bg-page text-muted' : 'bg-accent text-ink'
						}`}
					>
						{hidden ? labels.hidden : labels.visible}
					</span>
					<h3
						className={`min-w-0 text-base leading-snug font-extrabold tracking-tight wrap-break-word sm:text-lg lg:text-xl ${
							hidden ? 'text-muted' : 'text-ink'
						}`}
					>
						{title}
					</h3>
				</div>

				<p className='text-sm font-medium text-muted'>
					<span className='font-bold text-ink'>{company}</span>
					<span aria-hidden='true'> · </span>
					{location}
				</p>

				<ul className='flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-subtle sm:text-sm'>
					<li>
						{labels.added} {formatDate(createdAt.slice(0, 10))}
					</li>
					{validUntil && (
						<li>
							{labels.validUntil} {formatDate(validUntil)}
						</li>
					)}
					<li className='flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 font-bold text-primary'>
						<HeartIcon filled className='size-3.5' />
						{savedCount} {pluralizePl(savedCount, labels.saved)}
					</li>
				</ul>

				{failed && (
					<p
						role='alert'
						className='rounded-2xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-800'
					>
						{labels.actionError}
					</p>
				)}
			</div>

			<div className='border-t border-ink/5 pt-4 lg:w-auto lg:shrink-0 lg:border-0 lg:pt-0'>
				{confirming ? (
					<div className='flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center'>
						<span className='text-sm font-bold text-ink'>{labels.confirmRemove}</span>
						<div className='grid grid-cols-2 gap-2 sm:flex'>
							<button
								type='button'
								disabled={busy}
								onClick={() => run(() => onRemove(id))}
								className={DANGER}
							>
								{labels.confirm}
							</button>
							<button
								type='button'
								disabled={busy}
								onClick={() => setConfirming(false)}
								className={NEUTRAL}
							>
								{labels.cancel}
							</button>
						</div>
					</div>
				) : (
					<div className='grid grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:justify-end'>
						{!hidden && (
							<Link href={`${LINKS.OFFERS}/${id}`} className={NEUTRAL}>
								{labels.view}
							</Link>
						)}
						<Link href={`${LINKS.OFFERS}/${id}/edit`} className={NEUTRAL}>
							{labels.edit}
						</Link>
						<button
							type='button'
							disabled={busy}
							onClick={() =>
								run(async () => {
									await onToggleHidden(id, !hidden)
									setBusy(false)
								})
							}
							className={NEUTRAL}
						>
							{hidden ? labels.show : labels.hide}
						</button>
						<button
							type='button'
							disabled={busy}
							onClick={() => setConfirming(true)}
							className={DANGER}
						>
							{labels.remove}
						</button>
					</div>
				)}
			</div>
		</article>
	)
}
