const timeFormat = new Intl.DateTimeFormat('pl-PL', { hour: '2-digit', minute: '2-digit' })
const dayFormat = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })
const shortDayFormat = new Intl.DateTimeFormat('pl-PL', { day: '2-digit', month: '2-digit' })

const dayKey = (date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`

export const formatMessageTime = (iso) => timeFormat.format(new Date(iso))

export function formatActivityTime(iso) {
	const date = new Date(iso)
	return dayKey(date) === dayKey(new Date()) ? timeFormat.format(date) : shortDayFormat.format(date)
}

export function groupByDay(messages) {
	const groups = []
	for (const message of messages) {
		const date = new Date(message.createdAt)
		const key = dayKey(date)
		const last = groups.at(-1)
		if (last?.key === key) last.items.push(message)
		else groups.push({ key, label: dayFormat.format(date), items: [message] })
	}
	return groups
}
