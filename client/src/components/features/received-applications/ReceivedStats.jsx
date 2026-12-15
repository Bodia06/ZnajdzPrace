import StatGrid from '@/components/features/shared/StatGrid'
import StatPill from '@/components/features/shared/StatPill'
import { RECEIVED_APPLICATIONS_DATA } from '@/constants'
import { pluralizePl } from '@/lib/format'

const { count, stats } = RECEIVED_APPLICATIONS_DATA

export default function ReceivedStats({ total, fresh, offers }) {
	return (
		<StatGrid>
			<StatPill label={pluralizePl(total, count)} value={total} />
			<StatPill label={stats.fresh} value={fresh} />
			<StatPill label={stats.offers} value={offers} />
		</StatGrid>
	)
}
