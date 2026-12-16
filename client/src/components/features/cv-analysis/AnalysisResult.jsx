'use client'

import Link from 'next/link'
import FeedbackTabs from './FeedbackTabs'
import HeroBadge from '@/components/features/home/Hero/HeroBadge'
import ScoreRing from '@/components/features/home/Tools/shared/ScoreRing'
import { CV_MATCH_DATA } from '@/constants/analysis/content'
import { LINKS } from '@/constants/layout/links'
import useCountUp from '@/hooks/analysis/useCountUp'

const delay = (ms) => ({ animationDelay: `${ms}ms` })

function Score({ score, label, outOf }) {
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

export default function AnalysisResult({ data, offer, result, fileName, onReset }) {
	const { score, summary, strengths, missing = [], tips } = result
	const { result: texts, again } = data
	const level = texts.levels.find(({ min }) => score >= min)

	return (
		<div className='mx-auto max-w-5xl px-4 pt-6 sm:px-6 sm:pt-10'>
			<header className='dot-grid relative overflow-hidden rounded-[28px] bg-ink p-5 text-white motion-safe:animate-rise sm:rounded-4xl sm:p-8'>
				<div
					aria-hidden='true'
					className='pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-primary/35 blur-3xl'
				/>

				<div className='relative flex flex-col items-center gap-4 min-[480px]:flex-row min-[480px]:justify-between min-[480px]:gap-3'>
					<HeroBadge item={texts.badge} />
					<button
						type='button'
						onClick={onReset}
						className='group flex min-h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2 min-[480px]:w-auto rounded-full bg-accent px-5 text-sm font-extrabold whitespace-nowrap text-ink transition hover:brightness-105 active:scale-[0.98]'
					>
						<span
							aria-hidden='true'
							className='text-lg leading-none transition-transform duration-300 group-hover:rotate-90'
						>
							+
						</span>
						{again}
					</button>
				</div>

				<div className='relative mt-7 grid grid-cols-1 items-center gap-7 sm:mt-8 sm:gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10 lg:gap-12 lg:px-3 lg:pb-3'>
					<Score score={score} label={level.label} outOf={texts.outOf} />

					<div className='min-w-0 text-center md:text-left'>
						<h1 className='text-3xl leading-[1.1] font-extrabold tracking-[-0.035em] sm:text-4xl'>
							{texts.title.before}{' '}
							<span className='inline-block -rotate-2 rounded-[0.25em] bg-accent px-[0.18em] pb-[0.04em] text-ink'>
								{texts.title.highlight}
							</span>
						</h1>
						<p className='mt-4 text-[15px] leading-7 text-pretty text-white/75'>{summary}</p>
						{fileName && (
							<p className='mx-auto mt-5 flex w-fit max-w-full items-center gap-2.5 rounded-full bg-white/10 py-1.5 pr-4 pl-1.5 ring-1 ring-white/15 md:mx-0'>
								<span
									aria-hidden='true'
									className='flex h-7 shrink-0 items-center rounded-full bg-primary px-2.5 text-[10px] font-extrabold tracking-wider'
								>
									PDF
								</span>
								<span title={fileName} className='min-w-0 truncate text-[13px] font-medium text-white/80'>
									{fileName}
								</span>
							</p>
						)}
					</div>
				</div>
			</header>

			<FeedbackTabs
				tabs={[
					...(offer
						? [
								{ kind: 'strengths', label: texts.strengths, items: strengths },
								{ kind: 'missing', label: texts.missing, items: missing }
							]
						: []),
					{ kind: 'tips', label: texts.tips, items: tips },
					...(offer ? [] : [{ kind: 'strengths', label: texts.strengths, items: strengths }])
				]}
			/>

			{offer && (
				<Link
					href={`${LINKS.OFFERS}/${offer.id}#apply`}
					className='mt-3 flex min-h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-extrabold whitespace-nowrap text-white transition hover:brightness-110 sm:mx-auto sm:mt-4 sm:w-fit sm:px-10'
				>
					{CV_MATCH_DATA.offer.apply}
				</Link>
			)}

			<p className='mx-auto mt-6 max-w-xl text-center text-xs leading-5 text-muted sm:mt-8'>
				{texts.disclaimer}
			</p>
		</div>
	)
}
