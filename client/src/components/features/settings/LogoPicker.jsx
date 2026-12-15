'use client'

import { useId, useRef, useState } from 'react'
import CompanyLogo from '@/components/ui/CompanyLogo'
import { LOGO_ACCEPT, SETTINGS_DATA } from '@/constants'
import { validateLogoFile } from '@/lib/logoFile'
import { removeLogo, uploadLogo } from '@/services/api/account'

const { logo } = SETTINGS_DATA.company

const ACTION =
	'min-h-10 cursor-pointer rounded-full px-4 text-sm font-bold transition disabled:cursor-wait disabled:opacity-60'

export default function LogoPicker({ name, logoUrl, onChanged }) {
	const inputId = useId()
	const inputRef = useRef(null)
	const [busy, setBusy] = useState(false)
	const [error, setError] = useState()

	const choose = async (event) => {
		const file = event.target.files?.[0]
		event.target.value = ''
		if (!file) return

		const problem = validateLogoFile(file)
		if (problem) {
			setError(problem)
			return
		}

		setBusy(true)
		setError(undefined)
		try {
			const result = await uploadLogo(file)
			onChanged(result.logoUrl)
		} catch {
			setError(logo.errors.server)
		} finally {
			setBusy(false)
		}
	}

	const remove = async () => {
		setBusy(true)
		setError(undefined)
		try {
			await removeLogo()
			onChanged(null)
		} catch {
			setError(logo.errors.server)
		} finally {
			setBusy(false)
		}
	}

	return (
		<div className='flex flex-col gap-2'>
			<label htmlFor={inputId} className='text-sm font-bold text-ink'>
				{logo.label}
			</label>
			<div className='flex flex-wrap items-center gap-5 rounded-2xl border-[1.5px] border-dashed border-ink/15 bg-page/60 p-4'>
				{logoUrl ? (
					// eslint-disable-next-line @next/next/no-img-element
					<img
						src={`/api${logoUrl}`}
						alt=''
						className='size-17 rounded-2xl bg-white object-contain ring-1 ring-ink/10'
					/>
				) : (
					<CompanyLogo name={name || '?'} tone='violet' />
				)}
				<div className='flex flex-wrap gap-2'>
					<input
						ref={inputRef}
						id={inputId}
						type='file'
						accept={LOGO_ACCEPT}
						onChange={choose}
						className='sr-only'
					/>
					<button
						type='button'
						disabled={busy}
						onClick={() => inputRef.current?.click()}
						className={`${ACTION} bg-primary text-white hover:brightness-110`}
					>
						{busy ? logo.uploading : logoUrl ? logo.change : logo.choose}
					</button>
					{logoUrl && (
						<button
							type='button'
							disabled={busy}
							onClick={remove}
							className={`${ACTION} bg-page text-ink hover:bg-ink/10`}
						>
							{logo.remove}
						</button>
					)}
				</div>
			</div>
			<p className={`text-xs ${error ? 'font-semibold text-red-800' : 'font-medium text-muted'}`} role={error ? 'alert' : undefined}>
				{error ?? logo.hint}
			</p>
		</div>
	)
}
