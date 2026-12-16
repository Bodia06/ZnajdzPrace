'use client'

import { useParams } from 'next/navigation'
import ConversationList from './ConversationList'
import MessagesThread from './MessagesThread'
import ListPage from '@/components/features/shared/ListPage'
import LoadingNotice from '@/components/features/shared/LoadingNotice'
import Notice from '@/components/features/shared/Notice'
import RetryNotice from '@/components/features/shared/RetryNotice'
import { useConversations } from '@/components/providers/ConversationsProvider'
import MailIcon from '@/components/ui/icons/MailIcon'
import { AUTH_ROLES, LINKS, MESSAGES_DATA, RESOURCE_STATUS } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'

const { title, description, loading, guest, error: errorTexts, empty, thread } = MESSAGES_DATA

const CARD =
	'min-h-0 min-w-0 flex-col overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_rgba(14,15,26,0.05)] ring-1 ring-ink/5'

export default function Messages() {
	const { id: activeId = null } = useParams()
	const { user, ready } = useAuth()
	const { status, items, version, reload } = useConversations()

	let body
	let loaded = false
	if (!ready || (user && status === RESOURCE_STATUS.loading)) {
		body = <LoadingNotice text={loading} />
	} else if (!user) {
		body = <Notice {...guest} href={LINKS.LOGIN} />
	} else if (status === RESOURCE_STATUS.error) {
		body = <RetryNotice {...errorTexts} retryLabel={errorTexts.retry} onRetry={reload} />
	} else {
		loaded = true
		body = (
			<div className='grid h-[calc(100dvh-6.5rem)] min-h-112 grid-cols-1 grid-rows-1 gap-4 sm:gap-6 lg:h-152 lg:grid-cols-[320px_minmax(0,1fr)] xl:h-168 xl:grid-cols-[360px_minmax(0,1fr)]'>
				<aside className={`${CARD} ${activeId ? 'hidden lg:flex' : 'flex'}`}>
					<ConversationList
						items={items}
						activeId={activeId}
						emptyText={user.role === AUTH_ROLES.employer ? empty.employer : empty.candidate}
					/>
				</aside>
				<section className={`${CARD} ${activeId ? 'flex' : 'hidden lg:flex'}`}>
					{activeId ? (
						<MessagesThread
							key={activeId}
							id={activeId}
							version={version}
							conversation={items.find((item) => item.id === activeId)}
						/>
					) : (
						<div className='m-auto flex max-w-xs flex-col items-center gap-4 p-8 text-center'>
							<span
								aria-hidden='true'
								className='flex size-16 items-center justify-center rounded-full bg-primary-soft text-primary'
							>
								<MailIcon className='size-7' />
							</span>
							<div>
								<p className='text-lg font-extrabold tracking-tight text-ink'>{thread.placeholder}</p>
								<p className='mt-1.5 text-sm leading-6 text-muted'>{thread.placeholderText}</p>
							</div>
						</div>
					)}
				</section>
			</div>
		)
	}

	return (
		<div className='mx-auto flex max-w-360 flex-col px-2 pt-2 pb-14 sm:px-6 sm:pt-4 sm:pb-20 xl:px-20'>
			<ListPage
				titleId='messages-title'
				title={title}
				description={description}
				wide={loaded}
				headerClassName={activeId ? 'max-lg:hidden' : ''}
			>
				{body}
			</ListPage>
		</div>
	)
}
