import { LINKS } from '@/constants'
import { getPageRange, isGap } from './pagination'

export function parseFavoritesPage(params = {}, name) {
	const value = [params[name]].flat()[0]
	const page = /^\d+$/.test(value ?? '') ? Number(value) : 1
	return Math.max(1, page)
}

export function getFavoritesPagination(page, totalPages, name) {
	const hrefTo = (number) => (number > 1 ? `${LINKS.FAVORITES}?${name}=${number}` : LINKS.FAVORITES)
	const toItems = (range) =>
		range.map((item, index) =>
			isGap(item)
				? { gap: true, key: `gap-${index}` }
				: { number: item, key: item, href: hrefTo(item), current: item === page }
		)

	return {
		pages: toItems(getPageRange(totalPages, page, 1)),
		compactPages: toItems(getPageRange(totalPages, page, 0)),
		prevHref: page > 1 ? hrefTo(page - 1) : null,
		nextHref: page < totalPages ? hrefTo(page + 1) : null
	}
}
