export default function ApplyIntro({ labels }) {
	return (
		<>
			<h2 className='text-base font-extrabold tracking-tight text-ink'>{labels.title}</h2>
			<p className='mt-1.5 text-sm leading-relaxed text-muted'>{labels.text}</p>
		</>
	)
}
