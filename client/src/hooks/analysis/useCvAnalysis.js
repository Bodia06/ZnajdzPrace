'use client'

import { useEffect, useRef, useState } from 'react'
import { getCvAnalysisErrorMessage } from '@/lib/cvAnalysisErrors'
import { validateCvFile } from '@/lib/cvFile'
import { analyzeCv } from '@/services/api/cvAnalysis'

export default function useCvAnalysis(offerId) {
	const [file, setFile] = useState(null)
	const [error, setError] = useState()
	const [result, setResult] = useState(null)
	const [pending, setPending] = useState(false)
	const request = useRef(null)

	useEffect(() => () => request.current?.abort(), [])

	const select = (next) => {
		const problem = validateCvFile(next)
		setFile(problem ? null : next)
		setError(problem ?? undefined)
		setResult(null)
	}

	const reset = () => {
		setFile(null)
		setError(undefined)
		setResult(null)
	}

	const submit = async () => {
		if (pending) return
		const problem = validateCvFile(file)
		if (problem) return setError(problem)

		const controller = new AbortController()
		request.current = controller
		setPending(true)
		setError(undefined)
		setResult(null)

		try {
			setResult(await analyzeCv(file, { offerId, signal: controller.signal }))
		} catch (caught) {
			if (!controller.signal.aborted) setError(getCvAnalysisErrorMessage(caught))
		} finally {
			setPending(false)
		}
	}

	return { file, error, result, pending, select, submit, reset }
}
