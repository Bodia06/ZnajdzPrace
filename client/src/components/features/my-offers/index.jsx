'use client'

import { useEffect, useState } from 'react'
import MyOfferRow from './MyOfferRow'
import FavoritesNotice from '@/components/features/favorites/FavoritesNotice'
import ResultsEmpty from '@/components/features/offers/OffersResults/ResultsEmpty'
import Button from '@/components/ui/Button'
import Pagination from '@/components/ui/Pagination'
import { AUTH_ROLES, LINKS, MY_OFFERS_DATA } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'
import { pluralizePl } from '@/lib/format'
import { buildPagination } from '@/lib/pagination'
import { deleteOffer, getMyOffers, setOfferHidden, subscribeToMyOffers } from '@/services/api/offers'

const TITLE_ID = 'my-offers-title'

const hrefTo = (number) => (number > 1 ? `${LINKS.OFFERS_MINE}?page=${number}` : LINKS.OFFERS_MINE)

export default function MyOffers({ page }) {
	const { user, ready } = useAuth()
	const [state, setState] = useState({ status: 'loading' })
	const [version, setVersion] = useState(0)
	const isEmployer = user?.role === AUTH_ROLES.employer
	const { title, description, add, row, empty, guest, candidate, error: errorTexts } = MY_OFFERS_DATA

	useEffect(() => {
		if (!isEmployer) return
		const controller = new AbortController()

		getMyOffers(page, { signal: controller.signal })
			.then((data) => setState({ status: 'ready', data }))
			.catch(() => {
				if (!controller.signal.aborted) setState({ status: 'error' })
			})

		return () => controller.abort()
	}, [isEmployer, page, version])

	useEffect(() => {
		if (!isEmployer) return
		return subscribeToMyOffers(() => setVersion((current) => current + 1))
	}, [isEmployer])

	const reload = () => {
		setState({ status: 'loading' })
		setVersion((current) => current + 1)
	}

	const toggleHidden = async (id, hidden) => {
		await setOfferHidden(id, hidden)
		setState((current) =>
			current.status === 'ready'
				? {
						...current,
						data: {
							...current.data,
							items: current.data.items.map((item) => (item.id === id ? { ...item, hidden } : item))
						}
					}
				: current
		)
	}

	const remove = async (id) => {
		await deleteOffer(id)
		reload()
	}

	let body
	if (!ready || (isEmployer && state.status === 'loading')) {
		body = (
			<p role='status' className='py-12 text-center text-sm font-medium text-muted'>
				{MY_OFFERS_DATA.loading}
			</p>
		)
	} else if (!user) {
		body = <FavoritesNotice {...guest} href={LINKS.LOGIN} />
	} else if (!isEmployer) {
		body = <FavoritesNotice {...candidate} href={LINKS.OFFERS} />
	} else if (state.status === 'error') {
		body = (
			<div className='flex flex-col items-center gap-4'>
				<ResultsEmpty title={errorTexts.title} text={errorTexts.text} />
				<button
					type='button'
					onClick={reload}
					className='cursor-pointer rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110'
				>
					{errorTexts.retry}
				</button>
			</div>
		)
	} else if (state.data.total === 0) {
		body = <FavoritesNotice {...empty} href={LINKS.OFFER_NEW} />
	} else {
		const { items, page: current, totalPages } = state.data
		const { pages, compactPages, prevHref, nextHref } = buildPagination(current, totalPages, hrefTo)

		body = (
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

	const total = isEmployer && state.status === 'ready' ? state.data.total : null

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
			<div className='mx-auto flex w-full min-w-0 max-w-4xl flex-col gap-3 sm:gap-4'>{body}</div>
		</section>
	)
}
