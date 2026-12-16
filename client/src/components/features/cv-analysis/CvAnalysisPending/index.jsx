'use client'

import { useEffect, useState } from 'react'
import ScannedDocument from './ScannedDocument'
import { PANEL } from '../styles'

const STAGE_DURATION_MS = 4500

export default function CvAnalysisPending({ texts }) {
	const { title, text, stages } = texts
	const [active, setActive] = useState(0)

	useEffect(() => {
		const timer = setInterval(
			() => setActive((index) => Math.min(index + 1, stages.length - 1)),
			STAGE_DURATION_MS
		)
		return () => clearInterval(timer)
	}, [stages.length])

	return (
		<div className='p-2 sm:p-4'>
			<div className={PANEL}>
				<div
					role='status'
					className='flex min-h-128 flex-col items-center justify-center gap-8 px-5 py-10 motion-safe:animate-fade-in sm:gap-10 sm:px-6 sm:py-12 md:flex-row md:gap-12 md:py-16 lg:gap-20'
				>
					<ScannedDocument />
					<div className='w-full max-w-xs'>
						<h1 className='text-2xl leading-[1.1] font-extrabold tracking-[-0.04em] text-white sm:text-3xl'>
							{title}
						</h1>
						<p className='mt-3 text-sm leading-relaxed text-subtle'>{text}</p>
						<ol className='mt-7 flex flex-col gap-4'>
							{stages.map((stage, index) => {
								const done = index < active
								const current = index === active

								return (
									<li
										key={stage}
										aria-current={current ? 'step' : undefined}
										className={`flex items-center gap-3 text-sm font-bold transition-opacity duration-500 ${
											index > active ? 'opacity-35' : ''
										}`}
									>
										<span
											aria-hidden='true'
											className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-colors duration-500 ${
												done ? 'bg-accent text-ink' : 'bg-white/10 text-white'
											}`}
										>
											{done ? (
												'✓'
											) : current ? (
												<span className='size-3.5 rounded-full border-2 border-white/20 border-t-accent motion-safe:animate-spin' />
											) : (
												index + 1
											)}
										</span>
										<span className='text-white'>{stage}</span>
									</li>
								)
							})}
						</ol>
					</div>
				</div>
			</div>
		</div>
	)
}
