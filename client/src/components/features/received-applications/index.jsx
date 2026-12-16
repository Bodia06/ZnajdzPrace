'use client'

import { useState } from 'react'
import ApplicationsBoard from './ApplicationsBoard'
import ReceivedStats from './ReceivedStats'
import ListPage from '@/components/features/shared/ListPage'
import Notice from '@/components/features/shared/Notice'
import RoleGate from '@/components/features/shared/RoleGate'
import { AUTH_ROLES, LINKS, RECEIVED_APPLICATIONS_DATA } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'
import useApplicationFilters from '@/hooks/applications/useApplicationFilters'
import useRemoteResource from '@/hooks/common/useRemoteResource'
import { isFresh } from '@/lib/applications'
import { getReceivedApplications } from '@/services/api/applications'

const { title, description, loading, empty, guest, candidate, error } = RECEIVED_APPLICATIONS_DATA
const NO_APPLICATIONS = []

export default function ReceivedApplications({ page = 1 }) {
	const { user } = useAuth()
	const isEmployer = user?.role === AUTH_ROLES.employer
	const { status, data, reload } = useRemoteResource(getReceivedApplications, isEmployer)
	const filters = useApplicationFilters(data ?? NO_APPLICATIONS, page)
	const [now] = useState(() => Date.now())
	const hasData = Boolean(data?.length)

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
			<RoleGate
				role={AUTH_ROLES.employer}
				status={status}
				onRetry={reload}
				loading={loading}
				guest={guest}
				forbidden={candidate}
				forbiddenHref={LINKS.OFFERS}
				error={error}
			>
				{() =>
					hasData ? (
						<ApplicationsBoard total={data.length} filters={filters} page={page} now={now} />
					) : (
						<Notice {...empty} href={LINKS.OFFERS_MINE} />
					)
				}
			</RoleGate>
		</ListPage>
	)
}
