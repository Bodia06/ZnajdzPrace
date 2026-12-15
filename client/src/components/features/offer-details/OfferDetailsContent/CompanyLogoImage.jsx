'use client'

import { useState } from 'react'
import CompanyLogo from '@/components/ui/CompanyLogo'

export default function CompanyLogoImage({ src, name, tone, large = false }) {
	const [failed, setFailed] = useState(false)

	if (!src || failed)
		return <CompanyLogo name={name} tone={tone} className={large ? 'size-full text-4xl' : ''} />

	return (
		// eslint-disable-next-line @next/next/no-img-element
		<img
			src={src}
			alt=''
			onError={() => setFailed(true)}
			className={
				large
					? 'size-full rounded-2xl object-contain'
					: 'size-12 rounded-2xl bg-page object-contain ring-1 ring-ink/10 min-[750px]:size-17'
			}
		/>
	)
}
