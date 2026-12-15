'use client'

import { useId, useRef } from 'react'
import AlertIcon from '@/components/ui/icons/AlertIcon'
import DocumentIcon from '@/components/ui/icons/DocumentIcon'
import { CV_ACCEPT } from '@/constants'
import { formatFileSize } from '@/lib/cvFile'

export default function FilePicker({ labels, file, error, disabled, onSelect }) {
	const id = useId()
	const inputRef = useRef(null)

	const handleChange = (event) => {
		const next = event.target.files?.[0]
		event.target.value = ''
		if (next) onSelect(next)
	}

	return (
		<>
			<span id={`${id}-title`} className='text-sm font-bold text-ink'>
				{labels.label}
			</span>
			<input
				ref={inputRef}
				id={id}
				type='file'
				accept={CV_ACCEPT}
				onChange={handleChange}
				disabled={disabled}
				aria-invalid={Boolean(error)}
				aria-describedby={`${id}-hint`}
				className='sr-only'
				tabIndex={-1}
				aria-hidden='true'
			/>
			<button
				type='button'
				disabled={disabled}
				onClick={() => inputRef.current?.click()}
				aria-labelledby={`${id}-title ${id}-name`}
				aria-describedby={`${id}-hint`}
				className='flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-2xl border-[1.5px] border-dashed border-ink/15 bg-page/60 px-4 py-3 text-left transition hover:border-primary/40 disabled:cursor-wait disabled:opacity-60'
			>
				<DocumentIcon className='size-5 shrink-0 text-primary' />
				<span className='min-w-0 flex-1'>
					<span id={`${id}-name`} className='block truncate text-sm font-bold text-ink'>
						{file ? file.name : labels.choose}
					</span>
					{file && <span className='block text-xs font-medium text-muted'>{formatFileSize(file.size)}</span>}
				</span>
				{file && <span className='shrink-0 text-xs font-bold text-primary'>{labels.change}</span>}
			</button>

			{error ? (
				<p id={`${id}-hint`} role='alert' className='flex items-start gap-2 text-sm font-semibold text-red-800'>
					<AlertIcon className='mt-px shrink-0' />
					{error}
				</p>
			) : (
				<p id={`${id}-hint`} className='text-xs font-medium text-muted'>
					{labels.hint}
				</p>
			)}
		</>
	)
}
