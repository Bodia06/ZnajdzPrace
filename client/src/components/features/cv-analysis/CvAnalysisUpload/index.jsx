'use client'

import Dropzone from './Dropzone'
import FeatureCard from './FeatureCard'
import OfferChip from './OfferChip'
import { delay, PANEL } from '../styles'
import HeroBadge from '@/components/features/home/Hero/HeroBadge'
import { CV_MATCH_DATA } from '@/constants/analysis/content'

export default function CvAnalysisUpload({
	data,
	offer,
	offerMissing,
	file,
	error,
	onSelect,
	onSubmit
}) {
	const { badge, title, text, picker, submit, features } = data

	const handleSubmit = (event) => {
		event.preventDefault()
		onSubmit()
	}

	return (
		<>
			<div className='p-2 sm:p-4'>
				<div className={`${PANEL} px-4 py-8 sm:p-10 lg:p-14`}>
					<div className='relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-9 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_28rem] xl:gap-14 2xl:max-w-360'>
						<div className='text-center motion-safe:animate-rise lg:text-left'>
							<HeroBadge item={badge} />
							<h1 className='mt-4 text-[2rem] leading-[1.02] font-extrabold tracking-[-0.04em] text-balance sm:mt-7 sm:text-5xl xl:text-6xl'>
								{title.before}{' '}
								<span className='inline-block -rotate-1 rounded-[0.25em] bg-accent px-[0.18em] pb-[0.04em] text-ink'>
									{title.highlight}
								</span>{' '}
								{title.after}
							</h1>
							<p className='mx-auto mt-4 max-w-136 text-sm leading-relaxed text-subtle sm:mt-6 sm:text-[17px] lg:mx-0'>
								{text}
							</p>
						</div>

						<form
							noValidate
							onSubmit={handleSubmit}
							style={delay(150)}
							className='mx-auto flex w-full min-w-0 max-w-xl flex-col gap-4 rounded-[28px] bg-white p-3 text-ink shadow-2xl motion-safe:animate-rise sm:rounded-4xl sm:p-6 lg:max-w-none'
						>
							{offer && <OfferChip offer={offer} clearLabel={CV_MATCH_DATA.offer.clear} />}
							{offerMissing && (
								<p role='status' className='rounded-2xl bg-page px-4 py-3 text-sm font-semibold text-ink'>
									{CV_MATCH_DATA.offer.missing}
								</p>
							)}
							<Dropzone labels={picker} file={file} error={error} onSelect={onSelect} />
							<button
								type='submit'
								disabled={!file}
								className='min-h-12 cursor-pointer rounded-full bg-primary px-6 text-sm font-extrabold whitespace-nowrap text-white transition hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40'
							>
								{submit}
							</button>
							<p className='text-center text-xs leading-relaxed text-muted'>{picker.hint}</p>
						</form>
					</div>
				</div>
			</div>

			<ul className='mx-auto grid w-full max-w-7xl grid-cols-1 gap-3 px-4 pt-3 sm:gap-4 sm:px-6 sm:pt-4 lg:grid-cols-3 lg:px-12 2xl:max-w-360'>
				{features.map((feature, index) => (
					<li
						key={feature.title}
						style={delay(300 + index * 130)}
						className='grid motion-safe:animate-rise'
					>
						<FeatureCard {...feature} />
					</li>
				))}
			</ul>
		</>
	)
}
