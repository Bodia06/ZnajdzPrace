import { createApiProxy } from '@/lib/apiProxy'

export const dynamic = 'force-dynamic'

const proxy = createApiProxy('applications')

export { proxy as GET, proxy as POST }
