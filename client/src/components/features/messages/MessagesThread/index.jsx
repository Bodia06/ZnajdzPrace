'use client'

import Link from 'next/link'
import { useLayoutEffect, useRef } from 'react'
import ConversationAvatar from '../ConversationAvatar'
import MessageBubble from './MessageBubble'
import MessageComposer from './MessageComposer'
import ArrowIcon from '@/components/ui/icons/ArrowIcon'
import { LINKS, MESSAGES_DATA, RESOURCE_STATUS } from '@/constants'
import useMarkRead from '@/hooks/messages/useMarkRead'
import useThread from '@/hooks/messages/useThread'
import { groupByDay } from '@/lib/messages'

const { thread, status: statusTexts } = MESSAGES_DATA

const BACKGROUND =
	'bg-page bg-[radial-gradient(rgb(87_83_240/0.09)_1px,transparent_1px)] bg-size-[20px_20px]'

function Notice({ children }) {
	return (
		<div className={`flex flex-1 flex-col items-center justify-center p-8 text-center ${BACKGROUND}`}>
			<div className='flex max-w-sm flex-col items-center gap-4 rounded-3xl bg-white px-6 py-5 text-sm leading-6 font-medium text-muted shadow-[0_8px_30px_rgba(14,15,26,0.05)] ring-1 ring-ink/5'>
				{children}
			</div>
		</div>
	)
}

export default function MessagesThread({ id, conversation, version }) {
	const { status, messages, send, retry } = useThread(id, version)
	const scroller = useRef(null)
	const lastId = messages.at(-1)?.id

	useMarkRead(id, messages, version)

	useLayoutEffect(() => {
		const element = scroller.current
		if (element) element.scrollTop = element.scrollHeight
	}, [lastId])

	return (
		<>
			<header className='dot-grid relative m-2 mb-0 flex min-h-19 shrink-0 items-center gap-3 overflow-hidden rounded-[1.25rem] bg-ink px-3 py-3 text-white sm:px-4'>
				<div
					aria-hidden='true'
					className='pointer-events-none absolute -top-20 -right-10 size-48 rounded-full bg-primary/40 blur-3xl'
				/>
				<Link
					href={LINKS.MESSAGES}
					scroll={false}
					aria-label={thread.back}
					className='group relative flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/10 transition duration-200 hover:bg-accent hover:text-ink hover:ring-transparent active:scale-95 lg:hidden'
				>
					<ArrowIcon className='rotate-180 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none' />
				</Link>
				{conversation && (
					<div className='relative flex min-w-0 items-center gap-3'>
						<ConversationAvatar name={conversation.name} tone='accent' online={conversation.online} />
						<div className='min-w-0'>
							<h3 className='truncate text-base leading-6 font-extrabold tracking-tight'>
								{conversation.name}
							</h3>
							<div className='mt-1 flex min-w-0 items-center gap-2'>
								<p className='min-w-0 truncate rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-accent ring-1 ring-white/10'>
									{conversation.offerTitle}
								</p>
								<p
									className={`flex shrink-0 items-center gap-1.5 text-[11px] font-bold ${
										conversation.online ? 'text-emerald-400' : 'text-white/50'
									}`}
								>
									<span
										aria-hidden='true'
										className={`size-1.5 rounded-full ${conversation.online ? 'bg-emerald-400' : 'bg-white/40'}`}
									/>
									{conversation.online ? statusTexts.online : statusTexts.offline}
								</p>
							</div>
						</div>
					</div>
				)}
			</header>

			{status === RESOURCE_STATUS.notFound && <Notice>{thread.notFound}</Notice>}
			{status === RESOURCE_STATUS.error && (
				<Notice>
					<p role='alert'>{thread.error}</p>
					<button
						type='button'
						onClick={retry}
						className='min-h-11 cursor-pointer rounded-full bg-primary px-5 text-sm font-semibold text-white transition hover:brightness-110'
					>
						{thread.retry}
					</button>
				</Notice>
			)}
			{(status === RESOURCE_STATUS.loading || status === RESOURCE_STATUS.ready) && (
				<>
					{status === RESOURCE_STATUS.loading ? (
						<div
							role='status'
							aria-label={thread.loading}
							className={`m-2 mb-0 min-h-0 flex-1 rounded-[1.25rem] ${BACKGROUND}`}
						/>
					) : messages.length === 0 ? (
						<Notice>{thread.empty}</Notice>
					) : (
						<div
							ref={scroller}
							role='log'
							className={`m-2 mb-0 flex min-h-0 flex-1 flex-col overflow-y-auto rounded-[1.25rem] ${BACKGROUND}`}
						>
							<div className='mt-auto flex flex-col gap-6 px-3 py-5 sm:px-5'>
								{groupByDay(messages).map(({ key, label, items }) => (
									<section key={key} aria-label={label} className='flex flex-col gap-3'>
										<h4 className='sticky top-2 z-10 self-center rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-muted uppercase shadow-[0_8px_30px_rgba(14,15,26,0.06)] ring-1 ring-ink/5'>
											{label}
										</h4>
										<ol className='flex flex-col gap-1'>
											{items.map((message, index) => (
												<MessageBubble
													key={message.id}
													message={message}
													last={items[index + 1]?.own !== message.own}
												/>
											))}
										</ol>
									</section>
								))}
							</div>
						</div>
					)}
					<MessageComposer onSend={send} />
				</>
			)}
		</>
	)
}
