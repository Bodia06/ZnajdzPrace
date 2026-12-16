import { bodyLimit } from 'hono/body-limit'

export const MAX_CV_BYTES = 5 * 1024 * 1024

const PDF_SIGNATURE = [0x25, 0x50, 0x44, 0x46, 0x2d]
const MULTIPART_OVERHEAD_BYTES = 64 * 1024

export const cvBodyLimit = bodyLimit({
	maxSize: MAX_CV_BYTES + MULTIPART_OVERHEAD_BYTES,
	onError: (c) => c.json({ error: 'CV is too large' }, 413)
})

type CvFileResult =
	| { ok: true; bytes: Uint8Array }
	| { ok: false; status: 400 | 413 | 415; error: string }

export async function readCvFile(value: unknown): Promise<CvFileResult> {
	if (!(value instanceof File)) return { ok: false, status: 400, error: 'CV file is required' }
	if (value.size > MAX_CV_BYTES) return { ok: false, status: 413, error: 'CV is too large' }

	const bytes = new Uint8Array(await value.arrayBuffer())
	if (!PDF_SIGNATURE.every((byte, index) => bytes[index] === byte)) {
		return { ok: false, status: 415, error: 'CV must be a PDF' }
	}

	return { ok: true, bytes }
}
