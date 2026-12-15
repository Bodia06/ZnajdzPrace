'use client'

import FilePicker from './FilePicker'
import useApplyForm from '@/hooks/applications/useApplyForm'

export default function ApplyForm({ offerId, labels, replacing, onSubmitted, onCancel }) {
	const { file, error, submitting, select, submit } = useApplyForm({ offerId, onSubmitted })

	const handleSubmit = (event) => {
		event.preventDefault()
		submit()
	}

	return (
		<form onSubmit={handleSubmit} noValidate className='mt-4 flex flex-col gap-3'>
			<FilePicker labels={labels} file={file} error={error} disabled={submitting} onSelect={select} />

			<button
				type='submit'
				disabled={submitting}
				aria-busy={submitting}
				className='w-full cursor-pointer rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110 disabled:translate-y-0 disabled:cursor-wait disabled:opacity-60'
			>
				{submitting ? labels.submitting : replacing ? labels.saveReplace : labels.submit}
			</button>
			{replacing && (
				<button
					type='button'
					disabled={submitting}
					onClick={onCancel}
					className='w-full cursor-pointer rounded-full bg-page px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-ink/10 disabled:cursor-wait disabled:opacity-60'
				>
					{labels.cancel}
				</button>
			)}
		</form>
	)
}
