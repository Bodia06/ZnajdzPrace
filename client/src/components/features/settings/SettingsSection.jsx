export default function SettingsSection({ id, icon, title, text, tone = 'default', children }) {
	const danger = tone === 'danger'

	return (
		<section
			id={id}
			aria-labelledby={`${id}-title`}
			className={`flex min-w-0 scroll-mt-24 flex-col gap-6 rounded-3xl p-5 ring-1 sm:p-8 ${
				danger
					? 'bg-red-50/70 ring-red-200'
					: 'bg-white shadow-[0_8px_30px_rgba(14,15,26,0.05)] ring-ink/5'
			}`}
		>
			<header className='flex items-start gap-4'>
				<span
					aria-hidden='true'
					className={`flex size-11 shrink-0 items-center justify-center rounded-2xl ${
						danger ? 'bg-red-100 text-red-700' : 'bg-primary-soft text-primary'
					}`}
				>
					{icon}
				</span>
				<div className='min-w-0'>
					<h2
						id={`${id}-title`}
						className='text-lg font-extrabold tracking-tight text-ink sm:text-xl'
					>
						{title}
					</h2>
					{text && <p className='mt-1 text-sm leading-relaxed text-muted'>{text}</p>}
				</div>
			</header>
			{children}
		</section>
	)
}
