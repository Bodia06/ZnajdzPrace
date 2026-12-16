'use client'

import { useId, useState } from 'react'
import { MESSAGES_DATA } from '@/constants'

const { composer } = MESSAGES_DATA

function SendIcon() {
	return (
		<svg
			viewBox='0 0 24 24'
			className='size-5'
			fill='currentColor'
			aria-hidden='true'
		>
			<path d='M3.4 20.4 21.3 12.7a.75.75 0 0 0 0-1.4L3.4 3.6a.75.75 0 0 0-1 .9l1.9 6.3 9.2 1.2-9.2 1.2-1.9 6.3a.75.75 0 0 0 1 .9Z' />
		</svg>
	)
}

export default function MessageComposer({ onSend }) {
	const id = useId()
	const [text, setText] = useState('')
	const [sending, setSending] = useState(false)
	const [failed, setFailed] = useState(false)

	const body = text.trim()

	const submit = async () => {
		if (!body || sending) return
		setSending(true)
		setFailed(false)

		try {
			await onSend(body)
			setText('')
		} catch {
			setFailed(true)
		} finally {
			setSending(false)
		}
	}

	const handleSubmit = (event) => {
		event.preventDefault()
		submit()
	}

	const handleKeyDown = (event) => {
		if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return
		event.preventDefault()
		submit()
	}

	return (
		<form onSubmit={handleSubmit} className='bg-white p-2'>
			{failed && (
				<p id={`${id}-error`} role='alert' className='mb-1 px-3 text-xs font-semibold text-red-700'>
					{composer.error}
				</p>
			)}
			<div className='dot-grid relative flex items-end gap-2 overflow-hidden rounded-[1.25rem] bg-ink p-2'>
				<div
					aria-hidden='true'
					className='pointer-events-none absolute -bottom-20 -left-10 size-44 rounded-full bg-primary/35 blur-3xl'
				/>
				<label htmlFor={id} className='sr-only'>
					{composer.label}
				</label>
				<textarea
					id={id}
					value={text}
					onChange={(event) => setText(event.target.value)}
					onKeyDown={handleKeyDown}
					readOnly={sending}
					rows={1}
					maxLength={composer.maxLength}
					placeholder={composer.placeholder}
					aria-describedby={failed ? `${id}-error` : undefined}
					className='field-sizing-content max-h-32 min-h-11 min-w-0 flex-1 resize-none relative rounded-2xl bg-white/10 px-4 py-2.5 text-base leading-6 font-medium text-white caret-accent ring-1 ring-white/10 outline-none transition placeholder:text-white/50 focus:bg-white/15 focus:ring-accent/60 sm:text-sm sm:leading-6'
				/>
				<button
					type='submit'
					disabled={!body || sending}
					aria-label={composer.send}
					title={composer.send}
					className='relative flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl bg-accent text-ink transition duration-200 hover:-rotate-6 hover:brightness-105 active:scale-95 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/40 disabled:hover:rotate-0 disabled:hover:brightness-100'
				>
					<SendIcon />
				</button>
			</div>
		</form>
	)
}
