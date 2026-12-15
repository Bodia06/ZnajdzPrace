import CompanyLogoImage from '@/components/features/offer-details/OfferDetailsContent/CompanyLogoImage'
import BriefcaseIcon from '@/components/ui/icons/BriefcaseIcon'
import BuildingIcon from '@/components/ui/icons/BuildingIcon'
import CalendarIcon from '@/components/ui/icons/CalendarIcon'
import { formatDate, pluralizePl } from '@/lib/format'
import { safeWebUrl } from '@/lib/url'
import { toneOf } from '@/services/sources/offersAdapter'

function Stat({ icon: Icon, label, value, className = '' }) {
	return (
		<div
			className={`grid min-w-0 grid-cols-[auto_minmax(0,1fr)] content-start gap-x-2.5 rounded-2xl bg-white/8 p-3 ring-1 ring-white/10 backdrop-blur-sm sm:gap-x-3 sm:p-4 ${className}`}
		>
			<span
				aria-hidden='true'
				className='row-span-2 flex size-9 items-center justify-center rounded-xl bg-accent text-ink sm:size-10'
			>
				<Icon className='size-4.5 sm:size-5' />
			</span>
			<dt className='text-[11px] leading-tight font-semibold text-white/60 sm:text-xs'>{label}</dt>
			<dd className='mt-0.5 text-sm leading-tight font-extrabold wrap-anywhere text-white sm:text-base'>
				{value}
			</dd>
		</div>
	)
}

export default function CompanyBanner({ company, labels, titleId }) {
	const { name, nip, website, logoUrl, createdAt, offersCount } = company
	const safeWebsite = safeWebUrl(website)

	return (
		<header className='dot-grid relative flex flex-col gap-6 overflow-hidden rounded-3xl bg-ink px-4 py-6 text-white sm:gap-8 sm:rounded-4xl sm:px-8 sm:py-10 lg:px-12'>
			<div aria-hidden='true' className='pointer-events-none absolute -top-24 -right-20 size-80 rounded-full bg-primary/50 blur-3xl' />

			<div className='relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8'>
				<div className='flex min-w-0 items-center gap-4 sm:gap-6'>
					<span className='flex size-20 shrink-0 items-center justify-center rounded-2xl bg-white p-2 min-[400px]:size-24 min-[400px]:rounded-3xl min-[400px]:p-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.4)] sm:size-32 sm:p-3'>
						<CompanyLogoImage
							src={logoUrl ? `/api${logoUrl}` : null}
							name={name}
							tone={toneOf(name)}
							large
						/>
					</span>
					<div className='min-w-0'>
						<p className='text-xs font-bold tracking-widest text-accent uppercase'>{labels.meta}</p>
						<h2
							id={titleId}
							className='mt-1.5 text-xl leading-tight font-extrabold tracking-tight text-balance wrap-anywhere min-[400px]:text-2xl sm:text-4xl lg:text-5xl'
						>
							{name}
						</h2>
					</div>
				</div>

				{safeWebsite && (
					<a
						href={safeWebsite}
						target='_blank'
						rel='noopener noreferrer nofollow'
						className='w-full shrink-0 rounded-full bg-accent px-6 py-3.5 text-center text-sm font-extrabold text-ink transition hover:-translate-y-0.5 hover:brightness-105 sm:w-auto'
					>
						{labels.website}
					</a>
				)}
			</div>

			<dl className='relative grid grid-cols-1 gap-2.5 min-[400px]:grid-cols-2 sm:grid-cols-3 sm:gap-3'>
				<Stat
					icon={BriefcaseIcon}
					label={labels.offersTitleShort}
					value={`${offersCount} ${pluralizePl(offersCount, labels.count)}`}
					className='min-[400px]:col-span-2 sm:col-span-1'
				/>
				<Stat
					icon={CalendarIcon}
					label={labels.since}
					value={formatDate(createdAt.slice(0, 10))}
					className={nip ? '' : 'min-[400px]:col-span-2 sm:col-span-1'}
				/>
				{nip && <Stat icon={BuildingIcon} label={labels.nip} value={nip} />}
			</dl>
		</header>
	)
}
