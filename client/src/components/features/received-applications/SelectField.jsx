import { FIELD_SURFACE } from './styles'
import ArrowIcon from '@/components/ui/icons/ArrowIcon'

export default function SelectField({ label, value, onChange, className = '', children }) {
	return (
		<label className={`relative block min-w-0 ${className}`}>
			<span className='sr-only'>{label}</span>
			<select
				value={value}
				onChange={(event) => onChange(event.target.value)}
				className={`h-11 w-full cursor-pointer appearance-none truncate rounded-2xl pr-10 pl-4 text-sm font-bold text-ink transition outline-none hover:ring-primary/40 focus-visible:ring-2 focus-visible:ring-primary/50 sm:h-12 ${FIELD_SURFACE}`}
			>
				{children}
			</select>
			<ArrowIcon className='pointer-events-none absolute top-1/2 right-4 size-3 -translate-y-1/2 rotate-90 text-muted' />
		</label>
	)
}
