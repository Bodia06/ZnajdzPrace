'use client'

import { useId, useRef, useState } from 'react'
import AlertIcon from '@/components/ui/icons/AlertIcon'
import DocumentIcon from '@/components/ui/icons/DocumentIcon'
import { CV_ACCEPT } from '@/constants'
import { formatFileSize } from '@/lib/cvFile'

export default function Dropzone({ labels, file, error, disabled, onSelect }) {
	const id = useId()
	const inputRef = useRef(null)
	const [dragging, setDragging] = useState(false)

	const handleChange = (event) => {
		const next = event.target.files?.[0]
		event.target.value = ''
		if (next) onSelect(next)
	}

	const handleDragOver = (event) => {
		event.preventDefault()
		if (!disabled) setDragging(true)
	}

	const handleDragLeave = (event) => {
		if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false)
	}

	const handleDrop = (event) => {
		event.preventDefault()
		setDragging(false)
		const next = event.dataTransfer.files?.[0]
		if (!disabled && next) onSelect(next)
	}

	const surface = dragging
		? 'border-primary bg-primary-soft'
		: file
			? 'border-primary/40 bg-primary-soft/50'
			: 'border-ink/15 bg-page/60 hover:border-primary/40 hover:bg-primary-soft/40'

	return (
		<div className='flex flex-col gap-3'>
			<input
				ref={inputRef}
				type='file'
				accept={CV_ACCEPT}
				onChange={handleChange}
				disabled={disabled}
				className='sr-only'
				tabIndex={-1}
				aria-hidden='true'
			/>
			<button
				type='button'
				disabled={disabled}
				onClick={() => inputRef.current?.click()}
				onDragOver={handleDragOver}
				onDragLeave={handleDragLeave}
				onDrop={handleDrop}
				aria-describedby={error ? `${id}-error` : undefined}
				className={`flex min-h-48 w-full cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-[1.5px] border-dashed px-4 py-6 sm:min-h-56 sm:px-5 sm:py-8 text-center transition disabled:cursor-wait disabled:opacity-60 ${surface}`}
			>
				<span
					aria-hidden='true'
					className={`flex size-16 items-center justify-center rounded-2xl transition ${
						file
							? 'bg-primary text-white shadow-[0_10px_24px_rgba(87,83,240,0.35)]'
							: 'bg-white text-primary shadow-sm ring-1 ring-ink/5'
					}`}
				>
					<DocumentIcon className='size-7' />
				</span>
				<span className='flex w-full min-w-0 flex-col gap-1'>
					<span className={`text-[15px] font-bold text-ink sm:text-base ${file ? 'truncate' : 'text-balance'}`}>
						{file ? file.name : labels.drop}
					</span>
					<span className='text-sm font-medium text-muted'>
						{file ? formatFileSize(file.size) : labels.formats}
					</span>
				</span>
				<span className='rounded-full bg-white px-4 py-2 text-xs font-extrabold whitespace-nowrap text-primary shadow-sm ring-1 ring-ink/5'>
					{file ? labels.change : labels.choose}
				</span>
			</button>

			{error && (
				<p
					id={`${id}-error`}
					role='alert'
					className='flex items-start gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-800 ring-1 ring-red-200'
				>
					<AlertIcon className='mt-px shrink-0' />
					{error}
				</p>
			)}
		</div>
	)
}
