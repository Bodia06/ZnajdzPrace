import { APPLICATION_HISTORY_DATA, RECEIVED_APPLICATIONS_DATA } from '@/constants'

const HOUR_MS = 3_600_000
const DAY_MS = 24 * HOUR_MS

const monthFormat = new Intl.DateTimeFormat('pl-PL', { month: 'long', year: 'numeric' })

export const fullName = (candidate) => [candidate.firstName, candidate.lastName].filter(Boolean).join(' ')

export const initials = (candidate) => {
	const letters = [candidate.firstName, candidate.lastName].filter(Boolean).map((part) => part[0])
	return (letters.join('') || candidate.email[0]).toUpperCase()
}

export const offerKey = (application) => application.offerId ?? `removed:${application.offerTitle}`

export const isFresh = (application, now) =>
	now - new Date(application.createdAt).getTime() < RECEIVED_APPLICATIONS_DATA.newWindowHours * HOUR_MS

const SORTERS = {
	newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
	oldest: (a, b) => a.createdAt.localeCompare(b.createdAt),
	name: (a, b) =>
		(a.candidate.lastName || a.candidate.email).localeCompare(b.candidate.lastName || b.candidate.email, 'pl')
}

export function summarizeOffers(applications) {
	const offers = new Map()
	for (const application of applications) {
		const key = offerKey(application)
		const entry = offers.get(key) ?? { key, title: application.offerTitle, count: 0 }
		entry.count += 1
		offers.set(key, entry)
	}
	return [...offers.values()].sort((a, b) => a.title.localeCompare(b.title, 'pl'))
}

export function filterApplications(applications, { query, offer, sort }) {
	const needle = query.trim().toLowerCase()

	return applications
		.filter((application) => {
			if (offer && offerKey(application) !== offer) return false
			if (!needle) return true
			const { firstName, lastName, email } = application.candidate
			return [firstName, lastName, email].filter(Boolean).join(' ').toLowerCase().includes(needle)
		})
		.sort(SORTERS[sort])
}

export function relativeLabel(createdAt, now) {
	const { relative } = APPLICATION_HISTORY_DATA
	const days = Math.floor((now - new Date(createdAt).getTime()) / DAY_MS)
	if (days <= 0) return relative.today
	if (days === 1) return relative.yesterday
	if (days < relative.maxDays) return `${days} ${relative.daysAgo}`
	return null
}

const monthLabel = (iso) => {
	const text = monthFormat.format(new Date(iso))
	return text.charAt(0).toUpperCase() + text.slice(1)
}

export function groupByMonth(applications) {
	const groups = []
	for (const application of applications) {
		const key = application.createdAt.slice(0, 7)
		const last = groups.at(-1)
		if (last?.key === key) last.items.push(application)
		else groups.push({ key, label: monthLabel(application.createdAt), items: [application] })
	}
	return groups
}
