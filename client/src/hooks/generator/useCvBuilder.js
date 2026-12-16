'use client'

import { useEffect, useState } from 'react'
import useCvDownload from './useCvDownload'
import useCvDraft from './useCvDraft'
import { GENERATOR_DATA, GENERATOR_SECTIONS, GENERATOR_STEPS } from '@/constants'
import { createEntry, createInitialCv, createLanguage } from '@/lib/cv'
import { stepOfPath, validateCv, validateSkill } from '@/utils/validation/cv'

export default function useCvBuilder() {
	const [cv, setCv] = useState(createInitialCv)
	const [stepIndex, setStepIndex] = useState(0)
	const [passed, setPassed] = useState([])
	const [touched, setTouched] = useState({})
	const [attempted, setAttempted] = useState({})
	const [focusTick, setFocusTick] = useState(0)

	useEffect(() => {
		if (focusTick) document.querySelector('[aria-invalid="true"]')?.focus()
	}, [focusTick])

	const errors = validateCv(cv)
	const stepHasErrors = (stepId) => Object.keys(errors).some((path) => stepOfPath(path) === stepId)
	const isInvalid = (prefix) => Object.keys(errors).some((path) => path.startsWith(prefix))

	const fieldProps = (path) => {
		const visible = errors[path] && (touched[path] || attempted[stepOfPath(path)])

		return {
			error: visible ? GENERATOR_DATA.errors[errors[path]] : undefined,
			onBlur: () =>
				setTouched((current) => (current[path] ? current : { ...current, [path]: true }))
		}
	}

	const reveal = (stepId) => {
		setAttempted((current) => ({ ...current, [stepId]: true }))
		setFocusTick((tick) => tick + 1)
	}

	const firstIncomplete = GENERATOR_STEPS.findIndex(
		(step) => !passed.includes(step.id) || stepHasErrors(step.id)
	)
	const doneCount = firstIncomplete === -1 ? GENERATOR_STEPS.length : firstIncomplete

	const steps = GENERATOR_STEPS.map((step, index) => ({
		...step,
		active: index === stepIndex,
		done: index !== stepIndex && index < doneCount
	}))

	const update = (changes) => setCv((current) => ({ ...current, ...changes }))

	const setPersonal = (name, value) =>
		setCv((current) => ({ ...current, personal: { ...current.personal, [name]: value } }))

	const updateList = (section, change) =>
		setCv((current) => ({ ...current, [section]: change(current[section]) }))

	const addEntry = (section) => updateList(section, (list) => [...list, createEntry(section)])

	const removeEntry = (section, id) =>
		updateList(section, (list) =>
			list.length > 1 ? list.filter((entry) => entry.id !== id) : list
		)

	const setEntry = (section, id, name, value) =>
		updateList(section, (list) =>
			list.map((entry) => (entry.id === id ? { ...entry, [name]: value } : entry))
		)

	const addSkill = (text) => {
		const error = validateSkill(text, cv.skills)
		if (error) return error

		updateList(GENERATOR_SECTIONS.skills, (list) => [...list, text.trim()])
		return null
	}

	const removeSkill = (skill) =>
		updateList(GENERATOR_SECTIONS.skills, (list) => list.filter((item) => item !== skill))

	const addLanguage = () =>
		updateList(GENERATOR_SECTIONS.languages, (list) => [...list, createLanguage()])

	const removeLanguage = (id) =>
		updateList(GENERATOR_SECTIONS.languages, (list) =>
			list.filter((language) => language.id !== id)
		)

	const setLanguage = (id, name, value) =>
		updateList(GENERATOR_SECTIONS.languages, (list) =>
			list.map((language) => (language.id === id ? { ...language, [name]: value } : language))
		)

	const draft = useCvDraft({
		cv,
		getSnapshot: () => ({ cv, stepIndex, passed, touched, attempted }),
		onLoad: (loaded) => {
			setCv(loaded)
			setStepIndex(0)
			setPassed([])
			setTouched({})
			setAttempted({})
		},
		onRestore: (snapshot) => {
			setCv(snapshot.cv)
			setStepIndex(snapshot.stepIndex)
			setPassed(snapshot.passed)
			setTouched(snapshot.touched)
			setAttempted(snapshot.attempted)
		}
	})

	const { download, downloadError } = useCvDownload({
		cv,
		stepHasErrors,
		onInvalid: (index) => {
			setStepIndex(index)
			reveal(GENERATOR_STEPS[index].id)
		},
		onSuccess: () => setPassed(GENERATOR_STEPS.map((step) => step.id))
	})

	const next = () => {
		const { id } = GENERATOR_STEPS[stepIndex]
		if (stepHasErrors(id)) return reveal(id)

		setPassed((current) => (current.includes(id) ? current : [...current, id]))
		setStepIndex((index) => Math.min(index + 1, GENERATOR_STEPS.length - 1))
	}

	return {
		...draft,
		cv,
		steps,
		stepIndex,
		isFirst: stepIndex === 0,
		isLast: stepIndex === GENERATOR_STEPS.length - 1,
		next,
		back: () => setStepIndex((index) => Math.max(index - 1, 0)),
		setTemplate: (template) => update({ template }),
		setColor: (color) => update({ color }),
		fieldProps,
		isInvalid,
		setPersonal,
		addEntry,
		removeEntry,
		setEntry,
		addSkill,
		removeSkill,
		addLanguage,
		removeLanguage,
		setLanguage,
		download,
		downloadError
	}
}
