import { SETTINGS_DATA } from '@/constants'

const VARIANTS = {
	primary: 'bg-ink text-white shadow-[0_10px_24px_rgba(14,15,26,0.25)]',
	danger: 'bg-red-600 text-white'
}

export default function SubmitButton({ pending, variant = 'primary', children }) {
	return (
		<button
			type='submit'
			disabled={pending}
			className={`min-h-12 cursor-pointer rounded-2xl px-6 text-sm font-extrabold transition hover:opacity-90 active:scale-[0.99] disabled:cursor-wait disabled:opacity-70 ${VARIANTS[variant]}`}
		>
			{pending ? SETTINGS_DATA.submitting : children}
		</button>
	)
}
