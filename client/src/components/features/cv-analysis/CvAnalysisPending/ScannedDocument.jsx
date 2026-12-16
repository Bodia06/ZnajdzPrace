import { delay } from '../styles'

const LINES = ['w-2/3', 'w-full', 'w-5/6', 'w-full', 'w-3/4', 'w-full', 'w-1/2']

export default function ScannedDocument() {
	return (
		<div
			aria-hidden='true'
			className='relative h-64 w-48 overflow-hidden rounded-2xl bg-white p-5 shadow-[0_24px_60px_-20px_rgba(87,83,240,0.45)] ring-1 ring-ink/5 motion-safe:animate-float'
		>
			<div className='flex items-center gap-3'>
				<div className='size-10 rounded-full bg-primary-soft' />
				<div className='flex flex-1 flex-col gap-2'>
					<div className='h-2.5 w-4/5 rounded-full bg-ink/15' />
					<div className='h-2 w-1/2 rounded-full bg-ink/10' />
				</div>
			</div>
			<div className='mt-6 flex flex-col gap-3.5'>
				{LINES.map((width, index) => (
					<div
						key={index}
						style={delay(index * 180)}
						className={`h-2 rounded-full bg-ink/10 motion-safe:animate-pulse ${width}`}
					/>
				))}
			</div>
			<div className='absolute inset-x-0 top-1/2 motion-safe:animate-beam'>
				<div className='h-16 -translate-y-1/2 bg-linear-to-b from-transparent via-primary/20 to-transparent' />
				<div className='absolute inset-x-3 top-0 h-0.5 rounded-full bg-primary shadow-[0_0_16px_4px_rgba(87,83,240,0.55)]' />
			</div>
		</div>
	)
}
