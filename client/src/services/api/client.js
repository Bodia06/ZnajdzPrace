import { API_URL } from '@/config'
import { API_TIMEOUT_MS, HTTP_STATUS } from '@/constants'

export class ApiError extends Error {
	constructor(message, { status = 0, details } = {}) {
		super(message)
		this.name = 'ApiError'
		this.status = status
		this.details = details
	}

	get isNetwork() {
		return this.status === 0
	}
}

const readJson = (res) => res.json().catch(() => null)

export const invalidResponse = (details) =>
	new ApiError('Unexpected response from the server', { status: HTTP_STATUS.badGateway, details })

export function parseResponse(schema, data) {
	const result = schema.safeParse(data)
	if (!result.success) throw invalidResponse(result.error.issues)

	return result.data
}

export const bffApi = (path, options) => api(path, { baseUrl: '', ...options })

export async function api(
	path,
	{ method = 'GET', body, headers, signal, baseUrl = API_URL, timeoutMs = API_TIMEOUT_MS, ...options } = {}
) {
	const timeout = AbortSignal.timeout(timeoutMs)
	const isForm = body instanceof FormData
	let res

	try {
		res = await fetch(`${baseUrl}${path}`, {
			method,
			headers: {
				Accept: 'application/json',
				...(body !== undefined && !isForm && { 'Content-Type': 'application/json' }),
				...headers
			},
			body: body === undefined || isForm ? body : JSON.stringify(body),
			signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
			...options
		})
	} catch (error) {
		if (signal?.aborted) throw error
		const reason = timeout.aborted ? 'Request timed out' : 'Server is unreachable'
		throw new ApiError(reason, { details: error })
	}

	if (!res.ok) {
		const data = await readJson(res)
		throw new ApiError(data?.error ?? `Request failed: ${res.status} ${res.statusText}`, {
			status: res.status,
			details: data?.details
		})
	}

	if (res.status === 204) return null

	const data = await readJson(res)
	if (data === null) {
		signal?.throwIfAborted()
		if (timeout.aborted) throw new ApiError('Request timed out')
	}

	return data
}
