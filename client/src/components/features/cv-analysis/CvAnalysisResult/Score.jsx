'use client'

import { delay } from '../styles'
import ScoreRing from '@/components/features/home/Tools/shared/ScoreRing'
import useCountUp from '@/hooks/analysis/useCountUp'

export default function Score({ score, label, outOf }) {
	const value = useCountUp(score)

	return (
		<div className='flex flex-col items-center gap-4'>
			<ScoreRing
				value={value}
				fill='var(--color-accent)'
				track='rgb(255 255 255 / 0.12)'
				innerClassName='bg-ink text-white'
				className='size-40 sm:size-44'
			>
				<span aria-hidden='true' className='text-5xl leading-none font-extrabold tracking-tight tabular-nums'>
					{value}
				</span>
				<span className='sr-only'>{score}</span>
				<span className='mt-1 text-xs text-white/70'>{outOf}</span>
			</ScoreRing>
			<span
				style={delay(1200)}
				className='inline-block -rotate-2 rounded-full bg-accent px-4 py-1.5 text-xs font-extrabold text-ink motion-safe:animate-pop'
			>
				{label}
			</span>
		</div>
	)
}
