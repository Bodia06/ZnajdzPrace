'use client'

import { useState } from 'react'
import { FORM_STATUS } from '@/constants'
import { getApplyErrorMessage } from '@/lib/applyErrors'
import { validateCvFile } from '@/lib/cvFile'
import { applyToOffer } from '@/services/api/applications'

export default function useApplyForm({ offerId, onSubmitted }) {
	const [file, setFile] = useState(null)
	const [status, setStatus] = useState(FORM_STATUS.idle)
	const [error, setError] = useState()
	const submitting = status === FORM_STATUS.submitting

	const select = (next) => {
		const problem = validateCvFile(next)
		setFile(problem ? null : next)
		setError(problem ?? undefined)
		setStatus(FORM_STATUS.idle)
	}

	const submit = async () => {
		if (submitting) return
		const problem = validateCvFile(file)
		if (problem) {
			setError(problem)
			return
		}

		setStatus(FORM_STATUS.submitting)
		setError(undefined)
		try {
			await applyToOffer(offerId, file)
			onSubmitted()
		} catch (caught) {
			setError(getApplyErrorMessage(caught))
			setStatus(FORM_STATUS.failed)
		}
	}

	return { file, error, submitting, select, submit }
}
