'use client'

import { useCallback, useEffect, useState } from 'react'
import { getApplicationStatus } from '@/services/api/applications'

export default function useApplicationStatus(offerId, enabled) {
	const [state, setState] = useState({ checked: false, applied: false })

	useEffect(() => {
		if (!enabled) return
		const controller = new AbortController()

		getApplicationStatus(offerId, { signal: controller.signal })
			.then((result) => {
				if (result?.applied) setState((current) => ({ ...current, applied: true }))
			})
			.catch(() => {})
			.finally(() => {
				if (!controller.signal.aborted) setState((current) => ({ ...current, checked: true }))
			})

		return () => controller.abort()
	}, [offerId, enabled])

	const markApplied = useCallback(() => setState({ checked: true, applied: true }), [])

	return { ...state, markApplied }
}
