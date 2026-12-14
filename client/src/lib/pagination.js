import { PAGINATION_GAP as GAP } from '@/constants'

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, index) => from + index)

export const isGap = (item) => item === GAP

const getTotalPages = (total, pageSize) => Math.max(1, Math.ceil(total / pageSize))

export function getPageRange(total, current, siblings) {
	const slots = siblings * 2 + 5
	if (total <= slots) return range(1, total)

	if (current < slots - 2) return [...range(1, slots - 2), GAP, total]
	if (current > total - (slots - 3)) return [1, GAP, ...range(total - (slots - 3), total)]

	return [1, GAP, ...range(current - siblings, current + siblings), GAP, total]
}

export function parsePageParam(params = {}, name) {
	const value = [params[name]].flat()[0]
	return /^\d+$/.test(value ?? '') ? Math.max(1, Number(value)) : 1
}

export function buildPagination(page, totalPages, hrefTo) {
	const toItems = (pageRange) =>
		pageRange.map((item, index) =>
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

export function paginate(items, requestedPage, pageSize) {
	const totalPages = getTotalPages(items.length, pageSize)
	const page = Math.min(requestedPage, totalPages)
	const visible = items.slice((page - 1) * pageSize, page * pageSize)
	const filler = totalPages > 1 ? items.slice(0, pageSize - visible.length) : []

	return { page, totalPages, items: visible, filler }
}
