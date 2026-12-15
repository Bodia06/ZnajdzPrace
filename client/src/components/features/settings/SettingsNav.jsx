export default function SettingsNav({ label, items, active, onSelect }) {
	return (
		<nav aria-label={label} className='lg:sticky lg:top-24'>
			<ul className='scrollbar-hidden flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:rounded-3xl lg:bg-white lg:p-2 lg:shadow-[0_8px_30px_rgba(14,15,26,0.05)] lg:ring-1 lg:ring-ink/5'>
				{items.map(({ id, label: text, icon, danger }) => {
					const selected = id === active

					return (
						<li key={id} className='shrink-0'>
							<button
								type='button'
								onClick={() => onSelect(id)}
								aria-current={selected ? 'page' : undefined}
								className={`group flex w-full cursor-pointer items-center gap-3 rounded-full px-4 py-2.5 text-left text-sm font-bold whitespace-nowrap ring-1 transition lg:rounded-2xl lg:px-3 lg:ring-0 ${
									danger
										? selected
											? 'bg-red-50 text-red-700 ring-red-200'
											: 'bg-white text-red-700 ring-ink/5 hover:bg-red-50 lg:bg-transparent'
										: selected
											? 'bg-primary-soft text-primary ring-primary/20'
											: 'bg-white text-ink ring-ink/5 hover:bg-primary-soft hover:text-primary lg:bg-transparent'
								}`}
							>
								<span
									aria-hidden='true'
									className={`hidden size-8 shrink-0 items-center justify-center rounded-xl transition-colors lg:flex ${
										danger
											? 'bg-red-100 text-red-700'
											: selected
												? 'bg-white text-primary'
												: 'bg-page text-ink/70 group-hover:bg-white group-hover:text-primary'
									}`}
								>
									{icon}
								</span>
								{text}
							</button>
						</li>
					)
				})}
			</ul>
		</nav>
	)
}
