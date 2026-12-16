export default function ListPage({
	titleId,
	title,
	description,
	stats = null,
	wide = false,
	headerClassName = '',
	children
}) {
	return (
		<section
			aria-labelledby={titleId}
			className='flex min-w-0 flex-col gap-4 font-(family-name:--font-jakarta) sm:gap-6'
		>
			<header
				className={`dot-grid relative flex flex-col gap-4 overflow-hidden rounded-3xl bg-ink px-4 py-5 text-white sm:gap-5 sm:rounded-4xl sm:px-8 sm:py-8 lg:flex-row lg:items-end lg:justify-between lg:px-12 lg:py-10 ${headerClassName}`}
			>
				<div className='min-w-0'>
					<h2
						id={titleId}
						className='text-2xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl'
					>
						{title}
					</h2>
					<p className='mt-2 text-sm font-medium text-white/70 sm:text-base'>{description}</p>
				</div>
				{stats}
			</header>
			<div className={`flex w-full min-w-0 flex-col gap-3 sm:gap-4 ${wide ? '' : 'mx-auto max-w-4xl'}`}>
				{children}
			</div>
		</section>
	)
}
