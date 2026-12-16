'use client'

import { useId, useRef, useState } from 'react'

const delay = (ms) => ({ animationDelay: `${ms}ms` })

function TipsList({ items }) {
	return (
		<ol className='divide-y divide-ink/8'>
			{items.map((tip, index) => (
				<li
					key={index}
					style={delay(index * 70)}
					className='flex gap-3 py-4 motion-safe:animate-rise last:pb-1 sm:gap-6 sm:py-6 sm:last:pb-0'
				>
					<span className='w-7 shrink-0 text-xl leading-7 font-extrabold tracking-tight text-primary tabular-nums sm:w-11 sm:text-[28px]'>
						{String(index + 1).padStart(2, '0')}
					</span>
					<div className='min-w-0 wrap-break-word'>
						<h3 className='text-[15px] leading-7 font-bold text-ink sm:text-[17px]'>{tip.title}</h3>
						<p className='mt-1 text-sm leading-6 text-pretty text-muted sm:text-[15px] sm:leading-7'>
							{tip.description}
						</p>
					</div>
				</li>
			))}
		</ol>
	)
}

function PointList({ items, icon, tone }) {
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

const LISTS = {
	tips: (items) => <TipsList items={items} />,
	strengths: (items) => <PointList items={items} icon='✓' tone='bg-accent text-ink' />,
	missing: (items) => <PointList items={items} icon='!' tone='bg-primary-soft text-primary' />
}

export default function FeedbackTabs({ tabs: allTabs }) {
	const id = useId()
	const refs = useRef([])
	const [active, setActive] = useState(0)

	const tabs = allTabs.filter(({ items }) => items.length > 0)
	if (tabs.length === 0) return null

	const { kind, items } = tabs[active]

	const handleKeyDown = (event) => {
		const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
		if (!step) return
		event.preventDefault()
		const next = (active + step + tabs.length) % tabs.length
		setActive(next)
		refs.current[next]?.focus()
	}

	return (
		<div
			style={delay(300)}
			className='mt-3 rounded-[28px] bg-white p-4 motion-safe:animate-rise sm:mt-4 sm:rounded-4xl sm:p-8'
		>
			<div
				role='tablist'
				onKeyDown={handleKeyDown}
				className='flex w-full gap-1 overflow-x-auto rounded-full bg-page p-1 [scrollbar-width:none] sm:w-fit [&::-webkit-scrollbar]:hidden'
			>
				{tabs.map((tab, index) => {
					const selected = index === active

					return (
						<button
							key={tab.kind}
							ref={(node) => {
								refs.current[index] = node
							}}
							type='button'
							role='tab'
							id={`${id}-tab-${index}`}
							aria-selected={selected}
							aria-controls={`${id}-panel`}
							tabIndex={selected ? 0 : -1}
							onClick={() => setActive(index)}
							className={`flex min-h-11 flex-auto cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 text-xs font-extrabold whitespace-nowrap transition sm:flex-none sm:gap-2.5 sm:px-5 sm:text-sm ${selected ? 'bg-ink text-white' : 'text-muted hover:text-ink'}`}
						>
							{tab.label}
							<span
								className={`min-w-6 shrink-0 rounded-full px-1.5 py-0.5 text-[11px] tabular-nums transition ${selected ? 'bg-accent text-ink' : 'bg-white text-muted'}`}
							>
								{tab.items.length}
							</span>
						</button>
					)
				})}
			</div>

			<div
				key={kind}
				role='tabpanel'
				id={`${id}-panel`}
				aria-labelledby={`${id}-tab-${active}`}
				className='mt-2 sm:mt-3'
			>
				{LISTS[kind](items)}
			</div>
		</div>
	)
}
