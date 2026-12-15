'use client'

import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import { LINKS } from '@/constants'
import { filterApplications, summarizeOffers } from '@/lib/applications'

export default function useApplicationFilters(applications, page) {
	const router = useRouter()
	const [query, setQuery] = useState('')
	const [offer, setOffer] = useState('')
	const [sort, setSort] = useState('newest')

	const offers = useMemo(() => summarizeOffers(applications), [applications])
	const filtered = useMemo(
		() => filterApplications(applications, { query, offer, sort }),
		[applications, query, offer, sort]
	)

	const backToFirstPage = () => {
		if (page > 1) router.replace(LINKS.APPLICATIONS)
	}

	const withReset = (setter) => (value) => {
		setter(value)
		backToFirstPage()
	}

	const clear = () => {
		setQuery('')
		setOffer('')
		backToFirstPage()
	}

	return {
		query,
		offer,
		sort,
		offers,
		filtered,
		filtersActive: Boolean(query.trim() || offer),
		changeQuery: withReset(setQuery),
		changeOffer: withReset(setOffer),
		changeSort: withReset(setSort),
		clear
	}
}
