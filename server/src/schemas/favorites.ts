import { z } from 'zod'

export const favoriteParamsSchema = z.object({ offerId: z.uuid() })
