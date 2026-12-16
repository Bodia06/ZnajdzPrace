'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { LINKS, MESSAGES_DATA } from '@/constants'
import { openConversation } from '@/services/api/conversations'

const { start } = MESSAGES_DATA

export default function StartConversationButton({ applicationId }) {
	const router = useRouter()
	const [pending, setPending] = useState(false)
	const [failed, setFailed] = useState(false)

	const handleClick = async () => {
		setPending(true)
		setFailed(false)

		try {
			const { id } = await openConversation(applicationId)
			router.push(`${LINKS.MESSAGES}/${id}`)
		} catch {
			setFailed(true)
		} finally {
			setPending(false)
		}
	}

	return (
		<>
			<button
				type='button'
				onClick={handleClick}
				disabled={pending}
				className='inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold whitespace-nowrap text-white transition hover:opacity-90 disabled:cursor-wait disabled:opacity-60 sm:flex-none'
			>
				{pending ? start.pending : start.action}
			</button>
			{failed && (
				<p role='alert' className='w-full text-xs font-semibold text-red-700 sm:text-right'>
					{start.error}
				</p>
			)}
		</>
	)
}
