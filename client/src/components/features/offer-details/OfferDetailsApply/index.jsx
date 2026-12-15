'use client'

import { useState } from 'react'
import ApplyCard from './ApplyCard'
import ApplyForm from './ApplyForm'
import ApplyGate from './ApplyGate'
import ApplyIntro from './ApplyIntro'
import ApplySuccess from './ApplySuccess'
import { AUTH_ROLES } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'
import useApplicationStatus from '@/hooks/applications/useApplicationStatus'

export default function OfferDetailsApply({ offerId, labels }) {
	const { user, ready } = useAuth()
	const isCandidate = user?.role === AUTH_ROLES.candidate
	const { checked, applied, markApplied } = useApplicationStatus(offerId, isCandidate)
	const [editing, setEditing] = useState(false)
	const [updated, setUpdated] = useState(false)

	if (!ready || (isCandidate && !checked)) return <ApplyCard busy />

	if (!isCandidate) {
		return (
			<ApplyCard>
				<ApplyIntro labels={labels} />
				<ApplyGate signedIn={Boolean(user)} labels={labels} />
			</ApplyCard>
		)
	}

	if (applied && !editing) {
		return (
			<ApplyCard>
				<ApplySuccess labels={labels} updated={updated} onReplace={() => setEditing(true)} />
			</ApplyCard>
		)
	}

	const handleSubmitted = () => {
		setUpdated(applied)
		markApplied()
		setEditing(false)
	}

	return (
		<ApplyCard>
			<ApplyIntro labels={labels} />
			<ApplyForm
				offerId={offerId}
				labels={labels}
				replacing={applied}
				onSubmitted={handleSubmitted}
				onCancel={() => setEditing(false)}
			/>
		</ApplyCard>
	)
}
