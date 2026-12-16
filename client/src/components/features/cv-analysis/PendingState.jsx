'use client'

import { useEffect, useState } from 'react'
const STAGE_DURATION_MS = 4500
const LINES = ['w-2/3', 'w-full', 'w-5/6', 'w-full', 'w-3/4', 'w-full', 'w-1/2']

function ScannedDocument() {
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
						style={{ animationDelay: `${index * 180}ms` }}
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

export default function PendingState({ texts }) {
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
		<div
			role='status'
			className='flex min-h-128 flex-col items-center justify-center gap-8 px-5 py-10 motion-safe:animate-fade-in sm:gap-10 sm:px-6 sm:py-12 md:flex-row md:gap-12 md:py-16 lg:gap-20'
		>
			<ScannedDocument />
			<div className='w-full max-w-xs'>
				<h2 className='text-2xl leading-[1.1] font-extrabold tracking-[-0.04em] text-white sm:text-3xl'>{title}</h2>
				<p className='mt-3 text-sm leading-relaxed text-subtle'>{text}</p>
				<ol className='mt-7 flex flex-col gap-4'>
					{stages.map((stage, index) => {
						const done = index < active
						const current = index === active

						return (
							<li
								key={stage}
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
	)
}
