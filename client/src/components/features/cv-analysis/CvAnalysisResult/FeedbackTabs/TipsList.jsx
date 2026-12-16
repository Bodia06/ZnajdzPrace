import { delay } from '../../styles'

export default function TipsList({ items }) {
	return (
		<ol className='divide-y divide-ink/8'>
			{items.map((tip, index) => (
				<li
					key={index}
					style={delay(index * 70)}
					className='flex gap-3 py-4 motion-safe:animate-rise last:pb-1 sm:gap-6 sm:py-6 sm:last:pb-0'
				>
					<span
						aria-hidden='true'
						className='w-7 shrink-0 text-xl leading-7 font-extrabold tracking-tight text-primary tabular-nums sm:w-11 sm:text-[28px]'
					>
						{String(index + 1).padStart(2, '0')}
					</span>
					<div className='min-w-0 wrap-break-word'>
						<h2 className='text-[15px] leading-7 font-bold text-ink sm:text-[17px]'>{tip.title}</h2>
						<p className='mt-1 text-sm leading-6 text-pretty text-muted sm:text-[15px] sm:leading-7'>
							{tip.description}
						</p>
					</div>
				</li>
			))}
		</ol>
	)
}
