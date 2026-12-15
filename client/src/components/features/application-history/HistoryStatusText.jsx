import { APPLICATION_HISTORY_DATA } from '@/constants'

const { row } = APPLICATION_HISTORY_DATA

export default function HistoryStatusText({ available }) {
	return (
		<>
			{available ? row.sent : row.unavailable}
			{!available && <span className='sr-only'>. {row.unavailableHint}</span>}
		</>
	)
}
