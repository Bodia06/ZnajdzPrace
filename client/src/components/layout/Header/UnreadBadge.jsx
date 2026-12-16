'use client'

import { useConversations } from '@/components/providers/ConversationsProvider'
import { MESSAGES_DATA } from '@/constants'

export default function UnreadBadge({ className = '' }) {
	const { unreadTotal } = useConversations()
	if (unreadTotal === 0) return null

	return (
		<span
			className={`min-w-5 rounded-full bg-red-500 px-1.5 text-center text-[11px] leading-5 font-extrabold text-white tabular-nums ring-2 ring-white ${className}`}
		>
			<span className='sr-only'>{MESSAGES_DATA.list.unread} </span>
			{unreadTotal > 99 ? '99+' : unreadTotal}
		</span>
	)
}
