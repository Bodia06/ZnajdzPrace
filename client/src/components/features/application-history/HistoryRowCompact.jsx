import Link from 'next/link'
import HistoryStatusText from './HistoryStatusText'
import { CARD } from './styles'
import AlertIcon from '@/components/ui/icons/AlertIcon'
import TickIcon from '@/components/ui/icons/TickIcon'
import { APPLICATION_HISTORY_DATA, LINKS } from '@/constants'
import { formatDateTime } from '@/lib/format'

const { row } = APPLICATION_HISTORY_DATA

export default function HistoryRowCompact({ application, ago }) {
	const { offerId, offerTitle, companyName, createdAt, available } = application
	const href = `${LINKS.OFFERS}/${offerId}`

	return (
		<article className={`flex flex-col gap-3 p-4 sm:hidden ${CARD}`}>
			<div className='flex min-w-0 items-center gap-3'>
				<span
					aria-hidden='true'
					className={`flex size-11 shrink-0 items-center justify-center rounded-xl text-base font-extrabold ${
						available ? 'bg-primary-soft text-primary' : 'bg-page text-muted'
					}`}
				>
					{companyName.charAt(0).toUpperCase()}
				</span>
				<div className='min-w-0 flex-1'>
					<h4
						className={`text-base leading-snug font-extrabold tracking-tight wrap-break-word ${
							available ? 'text-ink' : 'text-muted'
						}`}
					>
						{available ? (
							<Link href={href} className='transition hover:text-primary'>
								{offerTitle}
							</Link>
						) : (
							offerTitle
						)}
					</h4>
					<p className='mt-0.5 truncate text-sm font-semibold text-ink/70'>{companyName}</p>
				</div>
			</div>

			<div className='flex items-center justify-between gap-3 border-t border-ink/5 pt-3 text-xs'>
				<span
					className={`inline-flex items-center gap-1.5 text-sm font-bold ${available ? 'text-primary' : 'text-muted'}`}
				>
					{available ? <TickIcon className='size-4 shrink-0' /> : <AlertIcon className='size-4 shrink-0' />}
					<HistoryStatusText available={available} />
				</span>
				<time dateTime={createdAt} className='text-right font-medium text-muted'>
					{formatDateTime(createdAt)}
					{ago && <span className='block text-subtle'>{ago}</span>}
				</time>
			</div>

			{available && (
				<Link
					href={href}
					className='inline-flex min-h-11 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold whitespace-nowrap text-white transition hover:brightness-110 active:scale-[0.98]'
				>
					{row.view}
				</Link>
			)}
		</article>
	)
}
