'use client'

import { useCallback, useEffect, useState } from 'react'
import { RESOURCE_STATUS } from '@/constants'

const INITIAL = { status: RESOURCE_STATUS.loading }

export default function useRemoteResource(load, enabled = true) {
	const [state, setState] = useState(INITIAL)
	const [version, setVersion] = useState(0)

	useEffect(() => {
		if (!enabled) return
		const controller = new AbortController()

		load({ signal: controller.signal })
			.then((data) => setState({ status: RESOURCE_STATUS.ready, data }))
			.catch(() => {
				if (!controller.signal.aborted) setState({ status: RESOURCE_STATUS.error })
			})

		return () => controller.abort()
	}, [load, enabled, version])

	const refresh = useCallback(() => setVersion((current) => current + 1), [])

	const reload = useCallback(() => {
		setState(INITIAL)
		refresh()
	}, [refresh])

	const update = useCallback(
		(change) =>
			setState((current) =>
				current.status === RESOURCE_STATUS.ready ? { ...current, data: change(current.data) } : current
			),
		[]
	)

	return { status: state.status, data: state.data ?? null, reload, refresh, update }
}
