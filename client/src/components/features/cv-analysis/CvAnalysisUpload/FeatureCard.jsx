const TONES = {
	primary: 'bg-primary text-white',
	accent: 'bg-accent text-ink',
	dark: 'bg-ink text-white'
}

export default function FeatureCard({ tone, number, title, text }) {
	return (
		<article className='flex items-start gap-4 rounded-3xl border border-primary/50 bg-white p-4 sm:p-5 lg:flex-col lg:gap-5 lg:p-6'>
			<span
				aria-hidden='true'
				className={`flex size-11 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold tabular-nums ${TONES[tone]}`}
			>
				{number}
			</span>
			<div className='min-w-0'>
				<h2 className='text-[17px] leading-6 font-extrabold tracking-[-0.02em] text-ink'>{title}</h2>
				<p className='mt-1.5 text-sm leading-6 text-pretty text-muted'>{text}</p>
			</div>
		</article>
	)
}
