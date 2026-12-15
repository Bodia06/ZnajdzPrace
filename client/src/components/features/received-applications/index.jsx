'use client'

import { useState } from 'react'
import ApplicationsBoard from './ApplicationsBoard'
import ReceivedStats from './ReceivedStats'
import FavoritesNotice from '@/components/features/favorites/FavoritesNotice'
import ListPage from '@/components/features/shared/ListPage'
import LoadingNotice from '@/components/features/shared/LoadingNotice'
import RetryNotice from '@/components/features/shared/RetryNotice'
import { AUTH_ROLES, LINKS, RECEIVED_APPLICATIONS_DATA } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'
import useApplicationFilters from '@/hooks/applications/useApplicationFilters'
import useRemoteResource from '@/hooks/common/useRemoteResource'
import { isFresh } from '@/lib/applications'
import { getReceivedApplications } from '@/services/api/applications'

const { title, description, loading, empty, guest, candidate, error: errorTexts } = RECEIVED_APPLICATIONS_DATA
const NO_APPLICATIONS = []

export default function ReceivedApplications({ page = 1 }) {
	const { user, ready } = useAuth()
	const isEmployer = user?.role === AUTH_ROLES.employer
	const { status, data, reload } = useRemoteResource(getReceivedApplications, isEmployer)
	const filters = useApplicationFilters(data ?? NO_APPLICATIONS, page)
	const [now] = useState(() => Date.now())
	const hasData = Boolean(data?.length)

	let body
	if (!ready || (isEmployer && status === 'loading')) {
		body = <LoadingNotice text={loading} />
	} else if (!user) {
		body = <FavoritesNotice {...guest} href={LINKS.LOGIN} />
	} else if (!isEmployer) {
		body = <FavoritesNotice {...candidate} href={LINKS.OFFERS} />
	} else if (status === 'error') {
		body = <RetryNotice {...errorTexts} retryLabel={errorTexts.retry} onRetry={reload} />
	} else if (!hasData) {
		body = <FavoritesNotice {...empty} href={LINKS.OFFERS_MINE} />
	} else {
		body = <ApplicationsBoard total={data.length} filters={filters} page={page} now={now} />
	}

	const stats = hasData && (
		<ReceivedStats
			total={data.length}
			fresh={data.filter((application) => isFresh(application, now)).length}
			offers={filters.offers.length}
		/>
	)

	return (
		<ListPage
			titleId='received-applications-title'
			title={title}
			description={description}
			stats={stats || null}
			wide={hasData}
		>
			{body}
		</ListPage>
	)
}
