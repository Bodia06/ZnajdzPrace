import ListPage from '@/components/features/shared/ListPage'
import PageContainer from '@/components/ui/PageContainer'

export default function LegalPage({ id, content }) {
	const [notice, ...sections] = content.sections

	return (
		<PageContainer>
			<ListPage titleId={id} title={content.title} description={content.description}>
				<div className='flex items-start gap-3 rounded-3xl bg-accent px-4 py-4 text-ink shadow-[0_8px_30px_rgba(14,15,26,0.05)] sm:gap-4 sm:px-8 sm:py-6'>
					<span
						aria-hidden='true'
						className='flex size-9 shrink-0 items-center justify-center rounded-full bg-ink text-base font-extrabold text-accent sm:size-11 sm:text-lg'
					>
						!
					</span>
					<div className='min-w-0'>
						<h3 className='text-base leading-snug font-extrabold text-balance sm:text-xl'>
							{notice.title}
						</h3>
						<p className='mt-1 text-sm leading-6 font-medium text-pretty text-ink/75 sm:text-base sm:leading-7'>
							{notice.text}
						</p>
					</div>
				</div>

				<ol className='flex flex-col gap-3 sm:gap-4'>
					{sections.map(({ title, text }, index) => (
						<li
							key={title}
							className='flex items-start gap-4 rounded-3xl bg-white p-4 shadow-[0_8px_30px_rgba(14,15,26,0.05)] ring-1 ring-ink/5 transition-shadow hover:shadow-[0_12px_36px_rgba(87,83,240,0.12)] sm:gap-6 sm:p-8'
						>
							<span
								aria-hidden='true'
								className='flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-sm font-extrabold text-primary sm:size-12 sm:text-lg'
							>
								{String(index + 1).padStart(2, '0')}
							</span>
							<div className='min-w-0'>
								<h3 className='text-base leading-snug font-extrabold text-balance text-ink sm:text-xl'>
									{title}
								</h3>
								<p className='mt-1.5 text-sm leading-6 font-medium text-pretty text-muted sm:mt-2 sm:text-base sm:leading-7'>
									{text}
								</p>
							</div>
						</li>
					))}
				</ol>
			</ListPage>
		</PageContainer>
	)
}
