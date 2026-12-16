import AuthActions from '@/components/layout/Header/AuthActions'
import DesktopNav from '@/components/layout/Header/DesktopNav'
import MobileMenu from '@/components/layout/Header/MobileMenu'
import Logo from '@/components/ui/Logo'

export default function Header() {
	return (
		<header className='relative z-50 border-b border-foreground/10 bg-background print:hidden'>
			<div className='mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 nav:grid nav:grid-cols-[1fr_auto_1fr]'>
				<div className='justify-self-start'>
					<Logo heading />
				</div>

				<DesktopNav />

				<div className='hidden items-center gap-3 justify-self-end nav:flex'>
					<AuthActions />
				</div>

				<MobileMenu />
			</div>
		</header>
	)
}
