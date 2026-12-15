import ResultsEmpty from '@/components/features/offers/OffersResults/ResultsEmpty'

export default function RetryNotice({ title, text, retryLabel, onRetry }) {
	return (
		<div className='flex flex-col items-center gap-4'>
			<ResultsEmpty title={title} text={text} />
			<button
				type='button'
				onClick={onRetry}
				className='cursor-pointer rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110'
			>
				{retryLabel}
			</button>
		</div>
	)
}
