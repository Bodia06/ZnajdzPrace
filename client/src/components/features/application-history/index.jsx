'use client'

import { useState } from 'react'
import HistoryStats from './HistoryStats'
import HistoryTimeline from './HistoryTimeline'
import FavoritesNotice from '@/components/features/favorites/FavoritesNotice'
import ListPage from '@/components/features/shared/ListPage'
import LoadingNotice from '@/components/features/shared/LoadingNotice'
import RetryNotice from '@/components/features/shared/RetryNotice'
import { APPLICATION_HISTORY_DATA, AUTH_ROLES, LINKS } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'
import useRemoteResource from '@/hooks/common/useRemoteResource'
import { getMyApplications } from '@/services/api/applications'

const { title, description, loading, empty, guest, employer, error: errorTexts } = APPLICATION_HISTORY_DATA

export default function ApplicationHistory({ page = 1 }) {
	const { user, ready } = useAuth()
	const isCandidate = user?.role === AUTH_ROLES.candidate
	const { status, data, reload } = useRemoteResource(getMyApplications, isCandidate)
	const [now] = useState(() => Date.now())
	const hasData = Boolean(data?.length)

	let body
	if (!ready || (isCandidate && status === 'loading')) {
		body = <LoadingNotice text={loading} />
	} else if (!user) {
		body = <FavoritesNotice {...guest} href={LINKS.LOGIN} />
	} else if (!isCandidate) {
		body = <FavoritesNotice {...employer} href={LINKS.APPLICATIONS} />
	} else if (status === 'error') {
		body = <RetryNotice {...errorTexts} retryLabel={errorTexts.retry} onRetry={reload} />
	} else if (!hasData) {
		body = <FavoritesNotice {...empty} href={LINKS.OFFERS} />
	} else {
		body = <HistoryTimeline applications={data} page={page} now={now} />
	}

	const stats = hasData ? (
		<HistoryStats total={data.length} available={data.filter((application) => application.available).length} />
	) : null

	return (
		<ListPage titleId='application-history-title' title={title} description={description} stats={stats}>
			{body}
		</ListPage>
	)
}
