export default function StatPill({ label, value }) {
	return (
		<li className='flex min-w-0 items-baseline gap-2 rounded-full bg-white/10 px-3.5 py-1.5 ring-1 ring-white/15 sm:flex-col sm:items-start sm:gap-0.5 sm:rounded-2xl sm:px-4 sm:py-3'>
			<span className='text-base leading-none font-extrabold text-accent sm:text-3xl'>{value}</span>
			<span className='text-xs leading-tight font-semibold text-white/70 sm:text-sm'>{label}</span>
		</li>
	)
}
