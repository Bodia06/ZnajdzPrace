import MessageTicks from '../MessageTicks'
import { formatMessageTime } from '@/lib/messages'

export default function MessageBubble({ message, last }) {
	const { body, createdAt, own, read } = message
	const tail = last ? (own ? 'rounded-br-md' : 'rounded-bl-md') : ''

	return (
		<li className={`flex ${own ? 'justify-end' : 'justify-start'} ${last ? 'mb-2.5 last:mb-0' : ''}`}>
			<div
				className={`flex max-w-[85%] flex-wrap items-end gap-x-3 gap-y-0.5 rounded-3xl px-4 py-2.5 sm:max-w-[70%] ${tail} ${
					own
						? 'bg-linear-to-br from-primary to-[#6f6bff] text-white shadow-[0_8px_20px_-8px_rgba(87,83,240,0.55)]'
						: 'bg-white text-ink shadow-[0_8px_30px_rgba(14,15,26,0.06)] ring-1 ring-ink/5'
				}`}
			>
				<p className='min-w-0 flex-1 text-sm leading-6 font-medium wrap-break-word whitespace-pre-wrap'>{body}</p>
				<span
					className={`ml-auto flex items-center gap-1 pb-0.5 text-[10px] leading-4 font-semibold tabular-nums ${own ? 'text-white/65' : 'text-subtle'}`}
				>
					<time dateTime={createdAt}>{formatMessageTime(createdAt)}</time>
					{own && <MessageTicks read={read} className={read ? 'text-accent' : ''} />}
				</span>
			</div>
		</li>
	)
}
