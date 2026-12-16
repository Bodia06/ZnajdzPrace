import { delay } from '../../styles'

export default function PointList({ items, icon, tone }) {
	return (
		<ul className='divide-y divide-ink/8'>
			{items.map((point, index) => (
				<li
					key={index}
					style={delay(index * 70)}
					className='flex items-start gap-4 py-4 motion-safe:animate-rise last:pb-0 sm:py-5'
				>
					<span
						aria-hidden='true'
						className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${tone}`}
					>
						{icon}
					</span>
					<span className='min-w-0 text-sm leading-7 font-semibold text-pretty wrap-break-word text-ink sm:text-base'>
						{point}
					</span>
				</li>
			))}
		</ul>
	)
}
