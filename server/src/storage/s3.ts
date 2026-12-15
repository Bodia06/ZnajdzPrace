import {
	CreateBucketCommand,
	DeleteObjectCommand,
	GetObjectCommand,
	HeadBucketCommand,
	PutObjectCommand,
	S3Client
} from '@aws-sdk/client-s3'
import { s3Config } from './config.js'

const client = new S3Client({
	endpoint: s3Config.endpoint,
	region: s3Config.region,
	forcePathStyle: s3Config.forcePathStyle,
	credentials: { accessKeyId: s3Config.accessKeyId, secretAccessKey: s3Config.secretAccessKey },
	requestChecksumCalculation: 'WHEN_REQUIRED',
	responseChecksumValidation: 'WHEN_REQUIRED'
})

const Bucket = s3Config.bucket

const isMissing = (error: unknown) =>
	error instanceof Error &&
	['NoSuchKey', 'NotFound', 'NoSuchBucket'].includes(error.name)

export async function ensureBucket(): Promise<void> {
	try {
		await client.send(new HeadBucketCommand({ Bucket }))
	} catch (error) {
		if (!isMissing(error)) throw error
		await client.send(new CreateBucketCommand({ Bucket }))
	}
}

export async function putObject(key: string, body: Uint8Array, contentType: string): Promise<void> {
	await client.send(new PutObjectCommand({ Bucket, Key: key, Body: body, ContentType: contentType }))
}

export async function getObject(key: string) {
	try {
		const result = await client.send(new GetObjectCommand({ Bucket, Key: key }))
		if (!result.Body) return null
		return {
			body: result.Body.transformToWebStream(),
			contentType: result.ContentType ?? 'application/octet-stream',
			contentLength: result.ContentLength
		}
	} catch (error) {
		if (isMissing(error)) return null
		throw error
	}
}

export async function deleteObject(key: string): Promise<void> {
	await client.send(new DeleteObjectCommand({ Bucket, Key: key }))
}
