const TONES = {
	ink: 'bg-ink text-accent',
	accent: 'bg-accent text-ink ring-4 ring-white/10'
}

export default function ConversationAvatar({ name, tone = 'ink', online = false }) {
	return (
		<span aria-hidden='true' className='relative shrink-0'>
			<span
				className={`flex size-11 items-center justify-center rounded-full text-sm font-extrabold uppercase ${TONES[tone]}`}
			>
				{name.charAt(0)}
			</span>
			<span
				className={`absolute right-0 bottom-0 size-3.5 rounded-full border-2 border-white transition duration-300 motion-reduce:transition-none ${
					online ? 'scale-100 bg-emerald-500' : 'scale-0 bg-subtle'
				}`}
			/>
		</span>
	)
}
