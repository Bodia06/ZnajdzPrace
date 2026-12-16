import ListPage from '@/components/features/shared/ListPage'
import Button from '@/components/ui/Button'
import PageContainer from '@/components/ui/PageContainer'
import MailIcon from '@/components/ui/icons/MailIcon'
import { siteConfig } from '@/config'
import { CONTACT_DATA } from '@/constants'

export const metadata = {
	title: CONTACT_DATA.meta
}

const { title, description, email } = CONTACT_DATA

export default function ContactPage() {
	const address = siteConfig.contactEmail

	return (
		<PageContainer>
			<ListPage titleId='contact-title' title={title} description={description}>
				<div className='flex flex-col items-center gap-4 rounded-3xl bg-white px-4 py-8 text-center shadow-[0_8px_30px_rgba(14,15,26,0.05)] ring-1 ring-ink/5 sm:gap-5 sm:px-12 sm:py-14'>
					<span
						aria-hidden='true'
						className='flex size-14 items-center justify-center rounded-full bg-primary-soft text-primary sm:size-20'
					>
						<MailIcon className='size-7 sm:size-10' />
					</span>
					<div>
						<h3 className='text-lg leading-snug font-extrabold text-balance text-ink sm:text-2xl'>
							{email.title}
						</h3>
						<p className='mx-auto mt-2 max-w-md text-sm font-medium text-pretty text-muted sm:text-base'>
							{address ? email.text : email.unavailable}
						</p>
					</div>
					{address && (
						<Button
							href={`mailto:${address}`}
							variant='brand'
							className='w-full px-7 py-3.5 text-center break-all sm:w-auto'
						>
							{address}
						</Button>
					)}
				</div>
			</ListPage>
		</PageContainer>
	)
}
