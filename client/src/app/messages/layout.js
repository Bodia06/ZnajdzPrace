import Messages from '@/components/features/messages'

export default function MessagesLayout({ children }) {
	return (
		<>
			<Messages />
			{children}
		</>
	)
}
