import Link from 'next/link'
import StartConversationButton from './StartConversationButton'
import DocumentIcon from '@/components/ui/icons/DocumentIcon'
import { LINKS, RECEIVED_APPLICATIONS_DATA } from '@/constants'
import { formatDateTime } from '@/lib/format'
import { fullName, initials } from '@/lib/applications'
import { getApplicationCvUrl } from '@/services/api/applications'

const { row } = RECEIVED_APPLICATIONS_DATA

export default function ApplicationRow({ application, fresh }) {
	const { id, offerId, offerTitle, createdAt, candidate } = application
	const name = fullName(candidate)

	return (
		<article className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 rounded-3xl bg-white p-4 shadow-[0_8px_30px_rgba(14,15,26,0.05)] ring-1 ring-ink/5 transition [grid-template-areas:'avatar_name'_'offer_offer'_'cv_cv'] sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-x-4 sm:gap-y-1 sm:px-5 sm:[grid-template-areas:'avatar_name_cv'_'avatar_offer_cv'] xl:grid-cols-[auto_minmax(0,1.2fr)_minmax(0,1fr)_auto] xl:gap-x-5 xl:gap-y-0 xl:rounded-none xl:shadow-none xl:ring-0 xl:[grid-template-areas:'avatar_name_offer_cv'] xl:hover:bg-page/60">
			<span
				aria-hidden='true'
				className='flex size-11 [grid-area:avatar] items-center justify-center rounded-full bg-ink text-sm font-extrabold text-accent sm:size-12'
			>
				{initials(candidate)}
			</span>

			<div className='min-w-0 [grid-area:name]'>
				<div className='flex flex-wrap items-center gap-x-2 gap-y-1'>
					<h3 className='min-w-0 text-base leading-snug font-extrabold tracking-tight wrap-break-word text-ink'>
						{name || row.noName}
					</h3>
					{fresh && (
						<span className='rounded-full bg-accent px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-ink'>
							{row.fresh}
						</span>
					)}
				</div>
				<a
					href={`mailto:${candidate.email}`}
					className='block w-fit max-w-full text-sm font-medium break-all text-muted transition hover:text-primary'
				>
					{candidate.email}
				</a>
			</div>

			<div className='min-w-0 border-t border-ink/5 pt-3 text-sm [grid-area:offer] sm:border-0 sm:pt-0'>
				<span className='sr-only'>{row.offer}: </span>
				{offerId ? (
					<Link
						href={`${LINKS.OFFERS}/${offerId}`}
						title={row.viewOffer}
						className='block truncate font-bold text-ink transition hover:text-primary'
					>
						{offerTitle}
					</Link>
				) : (
					<span className='block truncate font-bold text-ink'>
						{offerTitle} <span className='font-medium text-subtle'>({row.offerRemoved})</span>
					</span>
				)}
				<time dateTime={createdAt} className='block text-xs font-medium text-subtle sm:text-sm'>
					{row.submitted} {formatDateTime(createdAt)}
				</time>
			</div>

			<div className='flex flex-wrap items-center gap-2 [grid-area:cv] sm:max-w-64 sm:justify-end xl:max-w-none'>
				<a
					href={getApplicationCvUrl(id)}
					target='_blank'
					rel='noopener noreferrer'
					className='inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold whitespace-nowrap text-white transition hover:brightness-110 sm:flex-none'
				>
					<DocumentIcon className='size-4' />
					{row.openCv}
					<span className='sr-only'> ({row.newTab})</span>
				</a>
				<StartConversationButton applicationId={id} />
			</div>
		</article>
	)
}
