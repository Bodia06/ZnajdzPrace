import Button from '@/components/ui/Button'
import HeartIcon from '@/components/ui/icons/HeartIcon'

export default function FavoritesNotice({ title, text, action, href }) {
	return (
		<div
			role='status'
			className='flex flex-col items-center gap-4 rounded-3xl bg-white px-4 py-8 text-center shadow-[0_8px_30px_rgba(14,15,26,0.05)] ring-1 ring-ink/5 min-[400px]:px-6 min-[400px]:py-10 sm:gap-5 sm:px-12 sm:py-14'
		>
			<span className='flex size-14 items-center justify-center rounded-full bg-primary-soft text-primary sm:size-20'>
				<HeartIcon className='size-7 sm:size-10' />
			</span>
			<div>
				<p className='text-lg leading-snug font-extrabold text-balance text-ink sm:text-2xl'>
					{title}
				</p>
				<p className='mx-auto mt-2 max-w-md text-sm font-medium text-pretty text-muted sm:text-base'>
					{text}
				</p>
			</div>
			<Button href={href} variant='brand' className='w-full px-7 py-3.5 text-center sm:w-auto'>
				{action}
			</Button>
		</div>
	)
}
