import HistoryRowCompact from './HistoryRowCompact'
import HistoryRowWide from './HistoryRowWide'
import { relativeLabel } from '@/lib/applications'

export default function HistoryRow({ application, now }) {
	const ago = relativeLabel(application.createdAt, now)

	return (
		<>
			<HistoryRowCompact application={application} ago={ago} />
			<HistoryRowWide application={application} ago={ago} />
		</>
	)
}
