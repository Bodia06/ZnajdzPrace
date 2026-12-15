export default function LoadingNotice({ text }) {
	return (
		<p role='status' className='py-12 text-center text-sm font-medium text-muted'>
			{text}
		</p>
	)
}
