import TickIcon from '@/components/ui/icons/TickIcon'

export default function ApplySuccess({ labels, updated, onReplace }) {
	return (
		<>
			<div role='status' className='flex items-start gap-3 rounded-2xl bg-primary-soft px-4 py-4 text-primary'>
				<TickIcon className='mt-0.5 size-5 shrink-0' />
				<div>
					<p className='text-sm font-extrabold'>{updated ? labels.updatedTitle : labels.successTitle}</p>
					<p className='mt-1 text-sm font-medium text-ink/80'>
						{updated ? labels.updatedText : labels.successText}
					</p>
				</div>
			</div>
			<button
				type='button'
				onClick={onReplace}
				className='mt-3 w-full cursor-pointer rounded-full bg-page px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-ink/10'
			>
				{labels.replace}
			</button>
		</>
	)
}
