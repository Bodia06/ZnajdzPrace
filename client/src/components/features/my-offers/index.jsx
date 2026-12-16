'use client'

import MyOfferRow from './MyOfferRow'
import Notice from '@/components/features/shared/Notice'
import RoleGate from '@/components/features/shared/RoleGate'
import Button from '@/components/ui/Button'
import Pagination from '@/components/ui/Pagination'
import { AUTH_ROLES, LINKS, MY_OFFERS_DATA, RESOURCE_STATUS } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'
import useMyOffers from '@/hooks/offers/useMyOffers'
import { pluralizePl } from '@/lib/format'
import { buildPagination } from '@/lib/pagination'

const TITLE_ID = 'my-offers-title'

const hrefTo = (number) => (number > 1 ? `${LINKS.OFFERS_MINE}?page=${number}` : LINKS.OFFERS_MINE)

const { title, description, add, row, loading, empty, guest, candidate, error } = MY_OFFERS_DATA

export default function MyOffers({ page }) {
	const { user } = useAuth()
	const isEmployer = user?.role === AUTH_ROLES.employer
	const { status, data, reload, toggleHidden, remove } = useMyOffers(page, isEmployer)
	const total = isEmployer && status === RESOURCE_STATUS.ready ? data.total : null

	const renderOffers = () => {
		if (data.total === 0) return <Notice {...empty} href={LINKS.OFFER_NEW} />

		const { items, page: current, totalPages } = data
		const { pages, compactPages, prevHref, nextHref } = buildPagination(current, totalPages, hrefTo)

		return (
			<>
				<ul className='flex flex-col gap-3 sm:gap-4'>
					{items.map((offer) => (
						<li key={offer.id}>
							<MyOfferRow
								offer={offer}
								labels={row}
								onToggleHidden={toggleHidden}
								onRemove={remove}
							/>
						</li>
					))}
				</ul>
				{totalPages > 1 && (
					<Pagination
						labels={MY_OFFERS_DATA.pagination}
						pages={pages}
						compactPages={compactPages}
						prevHref={prevHref}
						nextHref={nextHref}
						className='mt-4 self-center sm:mt-6'
					/>
				)}
			</>
		)
	}

	return (
		<section
			aria-labelledby={TITLE_ID}
			className='flex min-w-0 flex-col gap-4 font-(family-name:--font-jakarta) sm:gap-6'
		>
			<header className='dot-grid relative flex flex-col gap-4 overflow-hidden rounded-3xl bg-ink px-4 py-5 text-white sm:rounded-4xl sm:px-8 sm:py-8 md:flex-row md:items-center md:justify-between md:gap-6 lg:px-12 lg:py-10'>
				<div className='min-w-0'>
					<h2
						id={TITLE_ID}
						className='text-2xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl'
					>
						{title}
					</h2>
					<p className='mt-2 text-sm font-medium text-white/70 sm:text-base'>{description}</p>
					{total != null && total > 0 && (
						<p
							role='status'
							className='mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-xs font-bold ring-1 ring-white/15 sm:text-sm'
						>
							<span className='rounded-full bg-accent px-2.5 py-0.5 text-xs font-extrabold text-ink'>
								{total}
							</span>
							{pluralizePl(total, MY_OFFERS_DATA.count)}
						</p>
					)}
				</div>
				{isEmployer && (
					<Button
						href={LINKS.OFFER_NEW}
						variant='accent'
						className='w-full shrink-0 py-3.5 text-center sm:w-auto sm:self-start sm:px-8 md:self-auto'
					>
						{add}
					</Button>
				)}
			</header>
			<div className='mx-auto flex w-full min-w-0 max-w-4xl flex-col gap-3 sm:gap-4'>
				<RoleGate
					role={AUTH_ROLES.employer}
					status={status}
					onRetry={reload}
					loading={loading}
					guest={guest}
					forbidden={candidate}
					forbiddenHref={LINKS.OFFERS}
					error={error}
				>
					{renderOffers}
				</RoleGate>
			</div>
		</section>
	)
}
