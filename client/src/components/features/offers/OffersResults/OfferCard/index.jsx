import Link from 'next/link'
import CompanyLogo from '../../../../ui/CompanyLogo'
import FavoriteButton from './FavoriteButton'
import OfferSalary from './OfferSalary'
import OfferTags from './OfferTags'
import Button from '@/components/ui/Button'
import { LINKS } from '@/constants'

export default function OfferCard({ offer, labels }) {
	const { id, title, company, location, posted, isNew, tone, salary, tags } = offer
	const href = `${LINKS.OFFERS}/${id}`

	return (
		<article className='grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-3 rounded-3xl bg-white p-4 shadow-[0_8px_30px_rgba(14,15,26,0.05)] ring-1 ring-ink/5 transition hover:shadow-[0_12px_40px_rgba(14,15,26,0.09)] min-[750px]:grid-cols-[auto_minmax(0,1fr)_auto] min-[750px]:gap-x-5 min-[750px]:gap-y-0 min-[750px]:p-6'>
			<CompanyLogo name={company} tone={tone} className='row-span-2 min-[750px]:row-span-3' />

			<div className='flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 self-end min-[750px]:col-start-2 min-[750px]:row-start-1'>
				<h3 className='min-w-0 text-base leading-snug font-extrabold tracking-tight wrap-break-word text-ink min-[750px]:text-xl'>
					<Link href={href} className='transition hover:text-primary'>
						{title}
					</Link>
				</h3>
				{isNew && (
					<span className='rounded-full bg-accent px-2.5 py-1 text-[11px] font-extrabold tracking-wide whitespace-nowrap text-ink'>
						{labels.newLabel}
					</span>
				)}
			</div>

			<p className='flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5 self-start text-sm min-[750px]:col-start-2 min-[750px]:row-start-2 min-[750px]:flex-col min-[750px]:gap-0.5 min-[750px]:pt-1'>
				<span className='font-bold text-ink'>{company}</span>
				<span className='font-medium text-muted'>{location}</span>
				<span className='text-xs font-medium text-subtle min-[750px]:text-sm'>{posted}</span>
			</p>

			<div className='col-span-2 min-[750px]:col-span-1 min-[750px]:col-start-2 min-[750px]:row-start-3 min-[750px]:pt-3'>
				<OfferTags tags={tags} />
			</div>

			<div className='col-span-2 flex flex-col gap-3 border-t border-ink/5 pt-3 min-[750px]:col-span-1 min-[750px]:col-start-3 min-[750px]:row-span-3 min-[750px]:row-start-1 min-[750px]:items-end min-[750px]:justify-between min-[750px]:gap-4 min-[750px]:self-stretch min-[750px]:border-0 min-[750px]:pt-0'>
				<OfferSalary
					salary={salary}
					unit={labels.salaryUnit}
					period={labels.salaryPeriod}
					missing={labels.salaryMissing}
				/>
				<div className='flex items-center gap-3'>
					<FavoriteButton
						offerId={id}
						addLabel={labels.favoriteAdd}
						removeLabel={labels.favoriteRemove}
					/>
					<Button
						href={href}
						aria-label={`${labels.apply}: ${title}`}
						variant='brand'
						className='flex-1 py-3.5 text-center min-[750px]:flex-none'
					>
						{labels.apply}
					</Button>
				</div>
			</div>
		</article>
	)
}
