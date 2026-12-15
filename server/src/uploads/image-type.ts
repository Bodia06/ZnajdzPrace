export const LOGO_MAX_BYTES = 2 * 1024 * 1024

export type LogoType = 'png' | 'jpeg' | 'webp'

export const LOGO_CONTENT_TYPES: Record<LogoType, string> = {
	png: 'image/png',
	jpeg: 'image/jpeg',
	webp: 'image/webp'
}

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]
const JPEG_SIGNATURE = [0xff, 0xd8, 0xff]
const ASCII_RIFF = [0x52, 0x49, 0x46, 0x46]
const ASCII_WEBP = [0x57, 0x45, 0x42, 0x50]

const startsWith = (bytes: Uint8Array, signature: number[], offset = 0) =>
	bytes.length >= offset + signature.length && signature.every((byte, index) => bytes[offset + index] === byte)

export function detectImageType(bytes: Uint8Array): LogoType | null {
	if (startsWith(bytes, PNG_SIGNATURE)) return 'png'
	if (startsWith(bytes, JPEG_SIGNATURE)) return 'jpeg'
	if (startsWith(bytes, ASCII_RIFF) && startsWith(bytes, ASCII_WEBP, 8)) return 'webp'
	return null
}
