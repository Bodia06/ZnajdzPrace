export default function ApplyCard({ busy = false, children = null }) {
	return (
		<section
			aria-busy={busy || undefined}
			className='rounded-3xl bg-white p-5 font-(family-name:--font-jakarta) shadow-[0_8px_30px_rgba(14,15,26,0.05)] ring-1 ring-ink/5 sm:p-6 md:col-span-2 lg:col-span-1'
		>
			{children}
		</section>
	)
}
