const ABOUT_TITLE_ID = 'company-about-title'

export default function CompanyAbout({ company, labels }) {
	const description = company.description?.trim()

	return (
		<section
			aria-labelledby={ABOUT_TITLE_ID}
			className='flex min-w-0 flex-col gap-3 rounded-3xl bg-white p-5 shadow-[0_8px_30px_rgba(14,15,26,0.05)] ring-1 ring-ink/5 sm:p-7'
		>
			<h3 id={ABOUT_TITLE_ID} className='flex items-center gap-2 text-lg font-extrabold text-ink sm:text-xl'>
				<span aria-hidden='true' className='h-5 w-1 rounded-full bg-accent' />
				{labels.about}
			</h3>
			<p
				className={`text-sm leading-relaxed whitespace-pre-line wrap-anywhere sm:text-[15px] ${
					description ? 'text-ink/80' : 'text-muted italic'
				}`}
			>
				{description || labels.noDescription}
			</p>
		</section>
	)
}
