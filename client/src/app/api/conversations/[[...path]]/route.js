import { createApiProxy } from '@/lib/apiProxy'

export const dynamic = 'force-dynamic'

const proxy = createApiProxy('conversations')

export { proxy as GET, proxy as POST }
