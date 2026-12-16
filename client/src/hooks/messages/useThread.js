'use client'

import { useCallback, useEffect, useState } from 'react'
import { HTTP_STATUS } from '@/constants'
import { getMessages, sendMessage } from '@/services/api/conversations'

const statusFor = (error) =>
	error.status === HTTP_STATUS.notFound || error.status === HTTP_STATUS.badRequest ? 'notFound' : 'error'

export default function useThread(id, version) {
	const [state, setState] = useState({ status: 'loading', messages: [] })
	const [attempt, setAttempt] = useState(0)

	useEffect(() => {
		const controller = new AbortController()

		getMessages(id, { signal: controller.signal })
			.then((messages) => setState({ status: 'ready', messages }))
			.catch((error) => {
				if (controller.signal.aborted) return
				setState((current) =>
					current.status === 'ready' ? current : { status: statusFor(error), messages: [] }
				)
			})

		return () => controller.abort()
	}, [id, version, attempt])

	const send = useCallback(
		async (body) => {
			const message = await sendMessage(id, body)
			setState((current) =>
				current.messages.some((item) => item.id === message.id)
					? current
					: { status: 'ready', messages: [...current.messages, message] }
			)
		},
		[id]
	)

	const retry = useCallback(() => {
		setState({ status: 'loading', messages: [] })
		setAttempt((current) => current + 1)
	}, [])

	return { ...state, send, retry }
}
