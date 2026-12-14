import { createApiProxy } from '@/lib/apiProxy'

export const dynamic = 'force-dynamic'

const proxy = createApiProxy('favorites')

export { proxy as GET, proxy as PUT, proxy as DELETE }
