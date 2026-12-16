'use client'

import { useEffect } from 'react'
import { markConversationRead } from '@/services/api/conversations'

export default function useMarkRead(id, messages, version) {
	const messageId = messages.findLast((message) => !message.own)?.id ?? null

	useEffect(() => {
		if (!messageId) return

		function mark() {
			if (document.visibilityState !== 'visible') return
			document.removeEventListener('visibilitychange', mark)
			markConversationRead(id, messageId).catch(() => {
				document.addEventListener('visibilitychange', mark)
			})
		}

		document.addEventListener('visibilitychange', mark)
		mark()

		return () => document.removeEventListener('visibilitychange', mark)
	}, [id, messageId, version])
}
