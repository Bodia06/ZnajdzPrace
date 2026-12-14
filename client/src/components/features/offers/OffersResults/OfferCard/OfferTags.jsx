export default function OfferTags({ tags }) {
	return (
		<ul className='flex flex-wrap gap-1.5 sm:gap-2'>
			{tags.map((tag) => (
				<li
					key={tag.label}
					className={`max-w-full truncate rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap sm:px-3 sm:py-1.5 sm:text-[13px] ${
						tag.accent ? 'bg-primary-soft text-primary' : 'bg-page text-ink'
					}`}
				>
					{tag.label}
				</li>
			))}
		</ul>
	)
}
