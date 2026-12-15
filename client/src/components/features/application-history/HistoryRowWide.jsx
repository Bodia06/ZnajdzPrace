import Link from 'next/link'
import HistoryStatusText from './HistoryStatusText'
import { CARD } from './styles'
import CompanyLogo from '@/components/ui/CompanyLogo'
import AlertIcon from '@/components/ui/icons/AlertIcon'
import CalendarIcon from '@/components/ui/icons/CalendarIcon'
import TickIcon from '@/components/ui/icons/TickIcon'
import { APPLICATION_HISTORY_DATA, LINKS } from '@/constants'
import { formatDateTime } from '@/lib/format'

const { row } = APPLICATION_HISTORY_DATA

const CHIP =
	'inline-flex max-w-full flex-wrap items-center gap-x-1.5 gap-y-0.5 rounded-full px-3 py-1.5 text-sm leading-snug font-bold'

export default function HistoryRowWide({ application, ago }) {
	const { offerId, offerTitle, companyName, createdAt, available } = application
	const href = `${LINKS.OFFERS}/${offerId}`

	return (
		<article
			className={`hidden grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-4 p-5 sm:grid lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-x-5 lg:p-6 ${CARD}`}
		>
			<CompanyLogo name={companyName} tone='violet' className={available ? '' : 'opacity-50 grayscale'} />

			<div className='flex min-w-0 flex-col gap-2.5'>
				<div className='min-w-0'>
					<h4
						className={`text-lg leading-snug font-extrabold lg:text-xl tracking-tight wrap-break-word ${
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
					<p className='mt-0.5 text-sm font-bold text-ink/70'>{companyName}</p>
				</div>

				<ul className='flex flex-wrap gap-2'>
					<li className={`${CHIP} ${available ? 'bg-accent/60 text-ink' : 'bg-page text-muted'}`}>
						{available ? <TickIcon className='size-3.5 shrink-0' /> : <AlertIcon className='size-3.5 shrink-0' />}
						<span>
							<HistoryStatusText available={available} />
						</span>
					</li>
					<li className={`${CHIP} bg-page text-ink/80`}>
						<CalendarIcon className='size-3.5 shrink-0 text-primary' />
						<span className='sr-only'>{row.submitted}:</span>
						<time dateTime={createdAt} className='whitespace-nowrap'>
							{formatDateTime(createdAt)}
						</time>
						{ago && <span className='font-medium text-muted'>· {ago}</span>}
					</li>
				</ul>
			</div>

			{available && (
				<Link
					href={href}
					className='col-start-2 inline-flex min-h-11 items-center justify-center justify-self-start rounded-full bg-primary px-6 text-sm font-semibold whitespace-nowrap text-white transition hover:-translate-y-0.5 hover:brightness-110 lg:col-start-3 lg:justify-self-auto'
				>
					{row.view}
				</Link>
			)}
		</article>
	)
}
