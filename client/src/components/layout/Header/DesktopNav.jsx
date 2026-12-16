'use client'

import NavLink from '@/components/layout/Header/NavLink'
import { useNavigationItems } from '@/hooks'

export default function DesktopNav() {
	const items = useNavigationItems()

	return (
		<nav aria-label='Główna nawigacja' className='hidden nav:block'>
			<ul className='flex items-center gap-7'>
				{items.map((item) => (
					<li key={item.id}>
						<NavLink href={item.link} name={item.name} badge={item.badge} />
					</li>
				))}
			</ul>
		</nav>
	)
}
