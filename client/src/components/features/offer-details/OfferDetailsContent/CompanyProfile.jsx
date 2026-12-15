import Link from 'next/link'
import CompanyLogoImage from './CompanyLogoImage'
import { LINKS } from '@/constants'

export default function CompanyProfile({ name, tone, profile, ownerId, labels, wide = false }) {
	const { website, logoSrc } = profile ?? {}

	return (
		<section
			className={`flex min-w-0 flex-col gap-4 rounded-3xl bg-white p-5 font-(family-name:--font-jakarta) shadow-[0_8px_30px_rgba(14,15,26,0.05)] ring-1 ring-ink/5 sm:p-6 ${wide ? 'md:col-span-2 lg:col-span-1' : ''}`}
		>
			<h2 className='flex items-center gap-2 text-lg font-extrabold text-ink'>
				<span aria-hidden='true' className='h-5 w-1 rounded-full bg-accent' />
				{labels.company}
			</h2>
			<div className='flex items-center gap-4'>
				<CompanyLogoImage src={logoSrc} name={name} tone={tone} />
				<p className='min-w-0 text-base leading-tight font-extrabold wrap-anywhere text-ink'>{name}</p>
			</div>
			<div className='flex flex-col gap-2'>
				{ownerId && (
					<Link
						href={`${LINKS.COMPANIES}/${ownerId}`}
						className='rounded-full bg-primary px-5 py-3 text-center text-sm font-bold text-white transition hover:-translate-y-0.5 hover:brightness-110'
					>
						{labels.viewCompany}
					</Link>
				)}
				{website && (
					<a
						href={website}
						target='_blank'
						rel='noopener noreferrer nofollow'
						className='rounded-full bg-page px-5 py-3 text-center text-sm font-bold text-ink transition hover:bg-primary-soft hover:text-primary'
					>
						{labels.companyWebsite}
					</a>
				)}
			</div>
		</section>
	)
}
