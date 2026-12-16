'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { RESOURCE_STATUS } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'
import { getConversations, subscribeToConversations } from '@/services/api/conversations'

const INITIAL = { userId: null, status: RESOURCE_STATUS.loading, items: [] }

const ConversationsContext = createContext({ ...INITIAL, unreadTotal: 0, version: 0, reload: () => {} })

export const useConversations = () => useContext(ConversationsContext)

export default function ConversationsProvider({ children }) {
	const { user } = useAuth()
	const userId = user?.id ?? null
	const [state, setState] = useState(INITIAL)
	const [version, setVersion] = useState(0)

	const reload = useCallback(() => setVersion((current) => current + 1), [])

	useEffect(() => {
		if (!userId) return
		return subscribeToConversations(reload)
	}, [userId, reload])

	useEffect(() => {
		if (!userId) return
		const controller = new AbortController()

		getConversations({ signal: controller.signal })
			.then((items) => setState({ userId, status: RESOURCE_STATUS.ready, items }))
			.catch(() => {
				if (controller.signal.aborted) return
				setState((current) =>
					current.userId === userId && current.status === RESOURCE_STATUS.ready
						? current
						: { userId, status: RESOURCE_STATUS.error, items: [] }
				)
			})

		return () => controller.abort()
	}, [userId, version])

	const value = useMemo(() => {
		const { status, items } = state.userId === userId ? state : INITIAL
		return {
			status,
			items,
			unreadTotal: items.reduce((total, item) => total + item.unread, 0),
			version,
			reload
		}
	}, [state, userId, version, reload])

	return <ConversationsContext value={value}>{children}</ConversationsContext>
}
