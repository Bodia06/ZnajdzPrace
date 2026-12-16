'use client'

import { useCallback, useEffect, useState } from 'react'
import { HTTP_STATUS, RESOURCE_STATUS } from '@/constants'
import { getMessages, sendMessage } from '@/services/api/conversations'

const INITIAL = { status: RESOURCE_STATUS.loading, messages: [] }

const statusFor = (error) =>
	error.status === HTTP_STATUS.notFound || error.status === HTTP_STATUS.badRequest
		? RESOURCE_STATUS.notFound
		: RESOURCE_STATUS.error

export default function useThread(id, version) {
	const [state, setState] = useState(INITIAL)
	const [attempt, setAttempt] = useState(0)

	useEffect(() => {
		const controller = new AbortController()

		getMessages(id, { signal: controller.signal })
			.then((messages) => setState({ status: RESOURCE_STATUS.ready, messages }))
			.catch((error) => {
				if (controller.signal.aborted) return
				setState((current) =>
					current.status === RESOURCE_STATUS.ready
						? current
						: { status: statusFor(error), messages: [] }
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
					: { status: RESOURCE_STATUS.ready, messages: [...current.messages, message] }
			)
		},
		[id]
	)

	const retry = useCallback(() => {
		setState(INITIAL)
		setAttempt((current) => current + 1)
	}, [])

	return { ...state, send, retry }
}
