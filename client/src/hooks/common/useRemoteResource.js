'use client'

import { useCallback, useEffect, useState } from 'react'

export default function useRemoteResource(load, enabled = true) {
	const [state, setState] = useState({ status: 'loading' })
	const [version, setVersion] = useState(0)

	useEffect(() => {
		if (!enabled) return
		const controller = new AbortController()

		load({ signal: controller.signal })
			.then((data) => setState({ status: 'ready', data }))
			.catch(() => {
				if (!controller.signal.aborted) setState({ status: 'error' })
			})

		return () => controller.abort()
	}, [load, enabled, version])

	const reload = useCallback(() => {
		setState({ status: 'loading' })
		setVersion((current) => current + 1)
	}, [])

	return { status: state.status, data: state.data ?? null, reload }
}
