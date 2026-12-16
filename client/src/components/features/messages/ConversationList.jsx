'use client'

import Link from 'next/link'
import { useId, useState } from 'react'
import ConversationAvatar from './ConversationAvatar'
import MessageTicks from './MessageTicks'
import SearchIcon from '@/components/ui/icons/SearchIcon'
import { LINKS, MESSAGES_DATA } from '@/constants'
import { formatActivityTime } from '@/lib/messages'

const { list, status } = MESSAGES_DATA

function preview(message) {
	if (!message) return list.noMessages
	return message.own ? `${list.own} ${message.body}` : message.body
}

function ConversationItem({ conversation, active }) {
	const { id, name, offerTitle, online, unread, lastMessageAt, lastMessage } = conversation

	return (
		<Link
			href={`${LINKS.MESSAGES}/${id}`}
			scroll={false}
			aria-current={active ? 'page' : undefined}
			className={`flex items-center gap-3 rounded-[1.25rem] p-3 ring-1 transition duration-200 ${
				active
					? 'bg-linear-to-br from-primary to-[#6f6bff] text-white shadow-[0_10px_24px_-10px_rgba(87,83,240,0.6)] ring-transparent'
					: unread > 0
						? 'bg-primary-soft/60 text-ink ring-primary/30 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(14,15,26,0.07)]'
						: 'bg-white text-ink ring-ink/5 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(14,15,26,0.07)] hover:ring-primary/25'
			}`}
		>
			<ConversationAvatar name={name} tone={active ? 'accent' : 'ink'} online={online} />
			{online && <span className='sr-only'>{status.online}</span>}
			<span className='min-w-0 flex-1'>
				<span className='flex items-baseline justify-between gap-2'>
					<span className='truncate text-sm font-extrabold tracking-tight'>{name}</span>
					<time
						dateTime={lastMessageAt}
						className={`shrink-0 text-[11px] font-semibold tabular-nums ${active ? 'text-white/70' : 'text-subtle'}`}
					>
						{formatActivityTime(lastMessageAt)}
					</time>
				</span>
				<span
					className={`mt-1 block w-fit max-w-full truncate rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
						active ? 'bg-white/15 text-accent' : 'bg-primary-soft text-primary'
					}`}
				>
					{offerTitle}
				</span>
				<span className='mt-1 flex items-center gap-2'>
					{lastMessage?.own && (
						<MessageTicks
							read={lastMessage.read}
							className={active ? 'text-accent' : lastMessage.read ? 'text-primary' : 'text-subtle'}
						/>
					)}
					<span
						className={`min-w-0 flex-1 truncate text-xs ${
							active
								? 'font-medium text-white/75'
								: unread > 0
									? 'font-bold text-ink'
									: 'font-medium text-muted'
						}`}
					>
						{preview(lastMessage)}
					</span>
					{unread > 0 && (
						<span className='min-w-5.5 shrink-0 rounded-full bg-primary px-1.5 py-0.5 text-center text-[11px] leading-4 font-extrabold text-white tabular-nums shadow-[0_6px_14px_-4px_rgba(87,83,240,0.7)]'>
							<span className='sr-only'>{list.unread} </span>
							{unread > 99 ? '99+' : unread}
						</span>
					)}
				</span>
			</span>
		</Link>
	)
}

export default function ConversationList({ items, activeId, emptyText }) {
	const id = useId()
	const [query, setQuery] = useState('')

	const needle = query.trim().toLocaleLowerCase('pl')
	const visible = needle
		? items.filter(({ name, offerTitle }) =>
				`${name} ${offerTitle}`.toLocaleLowerCase('pl').includes(needle)
			)
		: items

	return (
		<>
			<div className='dot-grid relative m-2 mb-0 overflow-hidden rounded-[1.25rem] bg-ink p-3 text-white'>
				<div
					aria-hidden='true'
					className='pointer-events-none absolute -top-20 -right-12 size-48 rounded-full bg-primary/40 blur-3xl'
				/>
				<div className='relative flex min-h-10 items-center justify-between gap-3 px-1.5 pb-3'>
					<h3 className='text-lg font-extrabold tracking-tight'>{list.title}</h3>
					<span className='min-w-7 rounded-full bg-accent px-2 py-1 text-center text-xs font-extrabold text-ink tabular-nums'>
						{items.length}
					</span>
				</div>
				<label
					htmlFor={id}
					className='relative flex h-11 items-center gap-2.5 rounded-2xl bg-white/10 px-4 text-white/50 ring-1 ring-white/10 transition focus-within:bg-white/15 focus-within:ring-accent/60'
				>
					<SearchIcon className='size-4' />
					<span className='sr-only'>{list.search}</span>
					<input
						id={id}
						type='search'
						value={query}
						onChange={(event) => setQuery(event.target.value)}
						placeholder={list.search}
						className='min-w-0 flex-1 bg-transparent text-base font-medium text-white caret-accent outline-none placeholder:text-white/50 sm:text-sm'
					/>
				</label>
			</div>
			{visible.length > 0 ? (
				<nav aria-label={list.label} className='min-h-0 flex-1 overflow-y-auto p-2'>
					<ul className='flex flex-col gap-2 pt-0.5'>
						{visible.map((conversation) => (
							<li key={conversation.id}>
								<ConversationItem conversation={conversation} active={conversation.id === activeId} />
							</li>
						))}
					</ul>
				</nav>
			) : (
				<p className='px-8 py-10 text-center text-sm leading-6 font-medium text-muted'>
					{items.length > 0 ? list.noResults : emptyText}
				</p>
			)}
		</>
	)
}
