import SubmitButton from './SubmitButton'
import TickIcon from '@/components/ui/icons/TickIcon'
import { SETTINGS_DATA } from '@/constants'

export default function FormActions({ pending, done, label }) {
	return (
		<div className='flex flex-wrap items-center justify-end gap-4 border-t border-ink/5 pt-5'>
			{done && (
				<p
					role='status'
					className='mr-auto inline-flex items-center gap-2 text-sm font-bold text-primary motion-safe:animate-pop'
				>
					<span className='flex size-5 items-center justify-center rounded-full bg-primary-soft'>
						<TickIcon />
					</span>
					{SETTINGS_DATA.saved}
				</p>
			)}
			<SubmitButton pending={pending}>{label}</SubmitButton>
		</div>
	)
}
