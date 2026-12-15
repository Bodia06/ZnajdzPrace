import { z } from 'zod'

const s3Env = z.object({
	S3_ENDPOINT: z.url(),
	S3_REGION: z.string().min(1).default('us-east-1'),
	S3_BUCKET: z.string().min(3),
	S3_ACCESS_KEY: z.string().min(1),
	S3_SECRET_KEY: z.string().min(1),
	S3_FORCE_PATH_STYLE: z.enum(['true', 'false']).default('true')
})

const parsed = s3Env.safeParse(process.env)
if (!parsed.success) {
	const missing = parsed.error.issues.map((issue) => issue.path.join('.')).join(', ')
	throw new Error(`Invalid S3 configuration: ${missing}`)
}

export const s3Config = {
	endpoint: parsed.data.S3_ENDPOINT,
	region: parsed.data.S3_REGION,
	bucket: parsed.data.S3_BUCKET,
	accessKeyId: parsed.data.S3_ACCESS_KEY,
	secretAccessKey: parsed.data.S3_SECRET_KEY,
	forcePathStyle: parsed.data.S3_FORCE_PATH_STYLE === 'true'
}
