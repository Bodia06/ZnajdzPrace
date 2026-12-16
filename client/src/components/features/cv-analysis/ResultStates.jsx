import DocumentIcon from '@/components/ui/icons/DocumentIcon'
import { CV_ANALYSIS_DATA } from '@/constants/analysis/content'

export function EmptyState() {
	const { title, text, items } = CV_ANALYSIS_DATA.empty

	return (
		<div className='mx-auto flex min-h-96 max-w-md flex-col items-center justify-center text-center'>
			<span
				aria-hidden='true'
				className='flex size-14 items-center justify-center rounded-2xl bg-primary-soft text-primary'
			>
				<DocumentIcon className='size-6' />
			</span>
			<h2 className='mt-5 text-2xl font-extrabold tracking-tight text-ink'>{title}</h2>
			<p className='mt-2 text-sm leading-relaxed text-muted'>{text}</p>
			<ul className='mt-8 w-full divide-y divide-ink/5 text-left'>
				{items.map((item, index) => (
					<li key={item.title} className='flex gap-4 py-4'>
						<span className='w-6 shrink-0 text-sm font-extrabold text-primary tabular-nums'>
							{String(index + 1).padStart(2, '0')}
						</span>
						<div>
							<h3 className='text-sm font-bold text-ink'>{item.title}</h3>
							<p className='mt-0.5 text-sm leading-relaxed text-muted'>{item.text}</p>
						</div>
					</li>
				))}
			</ul>
		</div>
	)
}

export function PendingState() {
	const { title, text } = CV_ANALYSIS_DATA.pending

	return (
		<div role='status' className='flex min-h-96 flex-col items-center justify-center text-center'>
			<span
				aria-hidden='true'
				className='size-12 rounded-full border-4 border-primary-soft border-t-primary motion-safe:animate-spin'
			/>
			<p className='mt-6 text-xl font-extrabold text-ink'>{title}</p>
			<p className='mt-2 text-sm text-muted'>{text}</p>
		</div>
	)
}
