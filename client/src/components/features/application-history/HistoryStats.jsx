import StatGrid from '@/components/features/shared/StatGrid'
import StatPill from '@/components/features/shared/StatPill'
import { APPLICATION_HISTORY_DATA } from '@/constants'
import { pluralizePl } from '@/lib/format'

const { count, stats } = APPLICATION_HISTORY_DATA

export default function HistoryStats({ total, available }) {
	return (
		<StatGrid>
			<StatPill label={pluralizePl(total, count)} value={total} />
			<StatPill label={stats.available} value={available} />
			<StatPill label={stats.unavailable} value={total - available} />
		</StatGrid>
	)
}
