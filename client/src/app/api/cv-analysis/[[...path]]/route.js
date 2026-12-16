import { createApiProxy } from '@/lib/apiProxy'

export const dynamic = 'force-dynamic'

const proxy = createApiProxy('cv-analysis')

export { proxy as POST }
