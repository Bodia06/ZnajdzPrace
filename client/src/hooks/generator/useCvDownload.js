'use client'

import { useRef, useState } from 'react'
import { GENERATOR_DATA, GENERATOR_STEPS } from '@/constants'

export default function useCvDownload({ cv, stepHasErrors, onInvalid, onSuccess }) {
	const [tried, setTried] = useState(false)
	const [failed, setFailed] = useState(false)
	const downloading = useRef(false)

	const findInvalidStep = () => GENERATOR_STEPS.findIndex((step) => stepHasErrors(step.id))

	const download = async () => {
		if (downloading.current) return

		const invalidIndex = findInvalidStep()
		setTried(invalidIndex !== -1)
		setFailed(false)

		if (invalidIndex !== -1) return onInvalid(invalidIndex)

		downloading.current = true
		try {
			const { downloadCv } = await import('@/lib/pdf/downloadCv')
			await downloadCv(cv)
			onSuccess()
		} catch (error) {
			console.error(error)
			setFailed(true)
		} finally {
			downloading.current = false
		}
	}

	const getError = () => {
		const blockingStep = tried ? GENERATOR_STEPS[findInvalidStep()] : undefined
		if (blockingStep) return `${GENERATOR_DATA.title.downloadBlocked} ${blockingStep.label}`

		return failed ? GENERATOR_DATA.title.downloadFailed : null
	}

	return { download, downloadError: getError() }
}
