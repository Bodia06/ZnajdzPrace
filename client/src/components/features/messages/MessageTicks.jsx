import { MESSAGES_DATA } from '@/constants'

const { status } = MESSAGES_DATA

export default function MessageTicks({ read, className = '' }) {
	const label = read ? status.read : status.sent

	return (
		<span role='img' aria-label={label} title={label} className={`inline-flex shrink-0 ${className}`}>
			<svg
				aria-hidden='true'
				viewBox='0 0 20 12'
				fill='none'
				stroke='currentColor'
				strokeWidth='1.8'
				strokeLinecap='round'
				strokeLinejoin='round'
				className='h-3 w-5'
			>
				{read ? (
					<>
						<path d='M1.5 6.5 5 10l7-8' />
						<path d='M9 9.5l.5.5 8-8' />
					</>
				) : (
					<path d='M5.5 6.5 9 10l7-8' />
				)}
			</svg>
		</span>
	)
}
