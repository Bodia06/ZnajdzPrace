'use client'

import { useState } from 'react'
import { FORM_STATUS, HTTP_STATUS } from '@/constants'
import { validate } from '@/utils/validation'

function readApiError(error, statusErrors, fields) {
	const byStatus = statusErrors[error?.status]
	if (byStatus) return { fieldErrors: byStatus }

	if (error?.status === HTTP_STATUS.badRequest && Array.isArray(error.details)) {
		const fieldErrors = {}
		for (const { path } of error.details) {
			const name = Array.isArray(path) ? path[0] : undefined
			if (fields.includes(name)) fieldErrors[name] ??= 'invalid'
		}
		if (Object.keys(fieldErrors).length > 0) return { fieldErrors }
	}

	return { alert: 'server' }
}

export default function useSettingsForm({
	initial,
	schema,
	request,
	onDone,
	statusErrors = {},
	clearOnDone = []
}) {
	const [values, setValues] = useState(initial)
	const [errors, setErrors] = useState({})
	const [status, setStatus] = useState(FORM_STATUS.idle)
	const [alert, setAlert] = useState()

	const setValue = (name) => (value) => {
		setValues((current) => ({ ...current, [name]: value }))
		setErrors((current) => ({ ...current, [name]: undefined }))
		setStatus((current) => (current === FORM_STATUS.done ? FORM_STATUS.idle : current))
	}

	const reset = () => {
		setValues(initial)
		setErrors({})
		setAlert(undefined)
		setStatus(FORM_STATUS.idle)
	}

	const submit = async (event) => {
		event.preventDefault()
		if (status === FORM_STATUS.submitting) return

		const { data, errors: found } = validate(schema, values)
		setErrors(found)
		setAlert(undefined)
		if (!data) return

		setStatus(FORM_STATUS.submitting)
		try {
			await request(data)
			setStatus(FORM_STATUS.done)
			if (clearOnDone.length > 0) {
				setValues((current) => ({
					...current,
					...Object.fromEntries(clearOnDone.map((name) => [name, initial[name]]))
				}))
			}
			onDone?.(data)
		} catch (error) {
			const { fieldErrors, alert: alertKey } = readApiError(error, statusErrors, Object.keys(initial))
			setErrors(fieldErrors ?? {})
			setAlert(alertKey)
			setStatus(FORM_STATUS.idle)
		}
	}

	return { values, errors, status, alert, setValue, submit, reset }
}
