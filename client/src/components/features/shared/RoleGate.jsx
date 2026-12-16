'use client'

import LoadingNotice from './LoadingNotice'
import Notice from './Notice'
import RetryNotice from './RetryNotice'
import { LINKS, RESOURCE_STATUS } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'

export default function RoleGate({
	role,
	status,
	onRetry,
	loading,
	guest,
	forbidden,
	forbiddenHref,
	error,
	children
}) {
	const { user, ready } = useAuth()
	const allowed = user?.role === role

	if (!ready || (allowed && status === RESOURCE_STATUS.loading)) return <LoadingNotice text={loading} />
	if (!user) return <Notice {...guest} href={LINKS.LOGIN} />
	if (!allowed) return <Notice {...forbidden} href={forbiddenHref} />
	if (status === RESOURCE_STATUS.error)
		return <RetryNotice {...error} retryLabel={error.retry} onRetry={onRetry} />

	return children()
}
