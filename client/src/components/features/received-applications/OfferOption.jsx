export default function OfferOption({ label, count, active, onClick }) {
	return (
		<li>
			<button
				type='button'
				onClick={onClick}
				aria-pressed={active}
				className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
					active ? 'bg-ink text-white' : 'text-ink hover:bg-page'
				}`}
			>
				<span className='min-w-0 truncate'>{label}</span>
				<span
					className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-extrabold ${
						active ? 'bg-accent text-ink' : 'bg-page text-muted'
					}`}
				>
					{count}
				</span>
			</button>
		</li>
	)
}
