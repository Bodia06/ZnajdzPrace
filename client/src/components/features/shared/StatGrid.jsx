export default function StatGrid({ children }) {
	return (
		<ul className='flex flex-wrap gap-2 sm:grid sm:grid-cols-3 sm:gap-3 lg:w-136 lg:shrink-0'>{children}</ul>
	)
}
