'use client'

import { useEffect, useState } from 'react'

const easeOutCubic = (progress) => 1 - (1 - progress) ** 3

export default function useCountUp(target, duration = 1400) {
	const [value, setValue] = useState(0)

	useEffect(() => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
		const total = reduced ? 0 : duration
		let frame = 0
		let start

		const tick = (now) => {
			start ??= now
			const progress = total ? Math.min((now - start) / total, 1) : 1
			setValue(Math.round(target * easeOutCubic(progress)))
			if (progress < 1) frame = requestAnimationFrame(tick)
		}

		frame = requestAnimationFrame(tick)
		return () => cancelAnimationFrame(frame)
	}, [target, duration])

	return value
}
