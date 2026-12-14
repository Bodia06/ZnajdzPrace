import { createApiProxy } from '@/lib/apiProxy'

export const dynamic = 'force-dynamic'

const proxy = createApiProxy('my-offers')

export { proxy as GET, proxy as POST, proxy as PUT, proxy as PATCH, proxy as DELETE }
