const BULLET = /^\s*(?:[-*•–]|\d+[.)])\s+/

function toBlocks(text) {
	return text
		.replace(/\r\n?/g, '\n')
		.trim()
		.split(/\n{2,}/)
		.map((block) => block.split('\n').map((line) => line.trim()).filter(Boolean))
		.filter((lines) => lines.length > 0)
		.map((lines) =>
			lines.every((line) => BULLET.test(line))
				? { list: true, lines: lines.map((line) => line.replace(BULLET, '')) }
				: { list: false, lines }
		)
}

export default function DescriptionText({ text }) {
	return (
		<div className='flex max-w-prose flex-col gap-4 text-[15px] leading-7 text-ink/80 sm:text-base sm:leading-8'>
			{toBlocks(text).map(({ list, lines }, index) =>
				list ? (
					<ul key={index} className='flex flex-col gap-2 pl-1'>
						{lines.map((line, lineIndex) => (
							<li key={lineIndex} className='flex items-start gap-3'>
								<span className='mt-3 size-1.5 shrink-0 rounded-full bg-primary sm:mt-3.5' />
								<span className='min-w-0 wrap-anywhere'>{line}</span>
							</li>
						))}
					</ul>
				) : (
					<p key={index} className='wrap-anywhere text-pretty'>
						{lines.map((line, lineIndex) => (
							<span key={lineIndex}>
								{lineIndex > 0 && <br />}
								{line}
							</span>
						))}
					</p>
				)
			)}
		</div>
	)
}
