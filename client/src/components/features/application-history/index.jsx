'use client'

import { useState } from 'react'
import HistoryStats from './HistoryStats'
import HistoryTimeline from './HistoryTimeline'
import ListPage from '@/components/features/shared/ListPage'
import Notice from '@/components/features/shared/Notice'
import RoleGate from '@/components/features/shared/RoleGate'
import { APPLICATION_HISTORY_DATA, AUTH_ROLES, LINKS } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'
import useRemoteResource from '@/hooks/common/useRemoteResource'
import { getMyApplications } from '@/services/api/applications'

const { title, description, loading, empty, guest, employer, error } = APPLICATION_HISTORY_DATA

export default function ApplicationHistory({ page = 1 }) {
	const { user } = useAuth()
	const isCandidate = user?.role === AUTH_ROLES.candidate
	const { status, data, reload } = useRemoteResource(getMyApplications, isCandidate)
	const [now] = useState(() => Date.now())
	const hasData = Boolean(data?.length)

	const stats = hasData ? (
		<HistoryStats total={data.length} available={data.filter((application) => application.available).length} />
	) : null

	return (
		<ListPage titleId='application-history-title' title={title} description={description} stats={stats}>
			<RoleGate
				role={AUTH_ROLES.candidate}
				status={status}
				onRetry={reload}
				loading={loading}
				guest={guest}
				forbidden={employer}
				forbiddenHref={LINKS.APPLICATIONS}
				error={error}
			>
				{() =>
					hasData ? (
						<HistoryTimeline applications={data} page={page} now={now} />
					) : (
						<Notice {...empty} href={LINKS.OFFERS} />
					)
				}
			</RoleGate>
		</ListPage>
	)
}
