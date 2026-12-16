'use client'

import { useEffect, useState } from 'react'
import { GENERATOR_DATA, GENERATOR_SAVED_TIMEOUT } from '@/constants'
import { loadCvDraft, saveCvDraft } from '@/services/sources/cvDraft'

export default function useCvDraft({ cv, getSnapshot, onLoad, onRestore }) {
	const [saved, setSaved] = useState(false)
	const [hasDraft, setHasDraft] = useState(false)
	const [beforeLoad, setBeforeLoad] = useState(null)

	useEffect(() => {
		const timer = setTimeout(() => {
			try {
				setHasDraft(Boolean(loadCvDraft()))
			} catch {
				setHasDraft(false)
			}
		}, 0)

		return () => clearTimeout(timer)
	}, [])

	useEffect(() => {
		if (!saved) return

		const timer = setTimeout(() => setSaved(false), GENERATOR_SAVED_TIMEOUT)
		return () => clearTimeout(timer)
	}, [saved])

	const saveDraft = () => {
		if (hasDraft && !window.confirm(GENERATOR_DATA.title.draftOverwriteConfirm)) return

		try {
			saveCvDraft(cv)
			setSaved(true)
			setHasDraft(true)
			setBeforeLoad(null)
		} catch {
			setSaved(false)
		}
	}

	const loadDraft = () => {
		if (!window.confirm(GENERATOR_DATA.title.draftLoadConfirm)) return

		try {
			const draft = loadCvDraft()
			if (!draft) return setHasDraft(false)

			setBeforeLoad(getSnapshot())
			onLoad(draft)
		} catch {
			setHasDraft(false)
		}
	}

	const undoLoad = () => {
		if (!window.confirm(GENERATOR_DATA.title.draftUndoConfirm)) return

		onRestore(beforeLoad)
		setBeforeLoad(null)
	}

	return {
		saved,
		hasDraft,
		saveDraft,
		loadDraft,
		undoLoad: beforeLoad ? undoLoad : undefined
	}
}
