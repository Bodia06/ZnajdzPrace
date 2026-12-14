import { LINKS } from '@/constants'
import { buildPagination } from './pagination'

export const getFavoritesPagination = (page, totalPages, name) =>
	buildPagination(page, totalPages, (number) =>
		number > 1 ? `${LINKS.FAVORITES}?${name}=${number}` : LINKS.FAVORITES
	)
