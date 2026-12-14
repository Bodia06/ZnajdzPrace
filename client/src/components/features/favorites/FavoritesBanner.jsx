import HeartIcon from '@/components/ui/icons/HeartIcon'

function pluralize(count, { one, few, many }) {
	const lastTwo = count % 100
	const last = count % 10
	if (count === 1) return one
	if (last >= 2 && last <= 4 && !(lastTwo >= 12 && lastTwo <= 14)) return few
	return many
}

export default function FavoritesBanner({ id, title, description, count, countLabels }) {
	return (
		<header className='dot-grid relative flex flex-col gap-4 overflow-hidden rounded-3xl bg-ink px-4 py-5 text-white sm:rounded-4xl sm:px-8 sm:py-8 md:flex-row md:items-center md:justify-between md:gap-6 lg:px-12 lg:py-10'>
			<div className='min-w-0'>
				<div className='flex items-center gap-3 sm:gap-4'>
					<span className='flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-[0_8px_24px_rgba(87,83,240,0.45)] sm:size-14 sm:rounded-2xl lg:size-16'>
						<HeartIcon filled className='size-5 sm:size-7 lg:size-8' />
					</span>
					<h2
						id={id}
						className='min-w-0 text-2xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl'
					>
						{title}
					</h2>
				</div>
				<p className='mt-3 text-sm font-medium text-white/70 sm:text-base'>{description}</p>
			</div>

			{count != null && (
				<p
					role='status'
					className='inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-xs font-bold ring-1 ring-white/15 sm:px-4 sm:text-sm'
				>
					<span className='rounded-full bg-accent px-2.5 py-0.5 text-xs font-extrabold text-ink'>
						{count}
					</span>
					{pluralize(count, countLabels)}
				</p>
			)}
		</header>
	)
}
