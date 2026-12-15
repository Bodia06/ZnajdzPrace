import SelectField from './SelectField'
import { FIELD_SURFACE } from './styles'
import CrossIcon from '@/components/ui/icons/CrossIcon'
import SearchIcon from '@/components/ui/icons/SearchIcon'

export default function ApplicationsToolbar({ labels, query, onQuery, sort, onSort }) {
	return (
		<div role='search' aria-label={labels.label} className='flex flex-col gap-2 sm:flex-row sm:gap-3'>
			<label
				className={`flex h-11 min-w-0 items-center gap-3 rounded-2xl px-4 transition focus-within:ring-2 focus-within:ring-primary/50 sm:h-12 sm:flex-1 ${FIELD_SURFACE}`}
			>
				<SearchIcon className='size-4 shrink-0 text-muted' />
				<input
					type='text'
					value={query}
					onChange={(event) => onQuery(event.target.value)}
					placeholder={labels.searchPlaceholder}
					aria-label={labels.search}
					enterKeyHint='search'
					className='min-w-0 flex-1 truncate bg-transparent text-sm font-semibold text-ink outline-none placeholder:font-medium placeholder:text-subtle'
				/>
				{query && (
					<button
						type='button'
						onClick={() => onQuery('')}
						aria-label={labels.clearSearch}
						className='-mr-1 cursor-pointer p-1 text-muted transition hover:text-ink'
					>
						<CrossIcon className='size-3.5' />
					</button>
				)}
			</label>
			<SelectField label={labels.sort} value={sort} onChange={onSort} className='sm:w-56 sm:shrink-0'>
				<option value='newest'>{labels.sortNewest}</option>
				<option value='oldest'>{labels.sortOldest}</option>
				<option value='name'>{labels.sortName}</option>
			</SelectField>
		</div>
	)
}
