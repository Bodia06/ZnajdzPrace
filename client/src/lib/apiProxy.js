import { API_URL } from '@/config'

const SERVER_COOKIE = '__Host-session'
const LOCAL_COOKIE = 'session'

const isSecure = (request) =>
	request.headers.get('x-forwarded-proto') === 'https' || new URL(request.url).protocol === 'https:'

const toServerCookie = (cookie) =>
	cookie
		.split(/;\s*/)
		.map((part) =>
			part.startsWith(`${LOCAL_COOKIE}=`) ? `${SERVER_COOKIE}=${part.slice(LOCAL_COOKIE.length + 1)}` : part
		)
		.join('; ')

const toLocalSetCookie = (setCookie) =>
	setCookie.replace(`${SERVER_COOKIE}=`, `${LOCAL_COOKIE}=`).replace(/;\s*Secure/gi, '')

export function createApiProxy(prefix) {
	return async function proxy(request, { params }) {
		const { path = [] } = await params
		if (path.some((segment) => segment === '.' || segment === '..')) {
			return Response.json({ error: 'Not found' }, { status: 404 })
		}
		const secure = isSecure(request)
		const suffix = path.map((segment) => `/${encodeURIComponent(segment)}`).join('')
		const target = `${API_URL}/${prefix}${suffix}${new URL(request.url).search}`

		const headers = new Headers()
		for (const name of ['accept', 'content-type']) {
			const value = request.headers.get(name)
			if (value) headers.set(name, value)
		}
		const cookie = request.headers.get('cookie')
		if (cookie) headers.set('cookie', secure ? cookie : toServerCookie(cookie))

		let upstream
		try {
			upstream = await fetch(target, {
				method: request.method,
				headers,
				body: request.method === 'GET' || request.method === 'HEAD' ? undefined : await request.arrayBuffer(),
				redirect: 'manual',
				cache: 'no-store',
				signal: request.signal
			})
		} catch {
			return Response.json({ error: 'Server is unreachable' }, { status: 502 })
		}

		const responseHeaders = new Headers()
		for (const name of ['content-type', 'cache-control']) {
			const value = upstream.headers.get(name)
			if (value) responseHeaders.set(name, value)
		}
		for (const setCookie of upstream.headers.getSetCookie()) {
			responseHeaders.append('set-cookie', secure ? setCookie : toLocalSetCookie(setCookie))
		}

		return new Response(upstream.status === 204 ? null : upstream.body, {
			status: upstream.status,
			headers: responseHeaders
		})
	}
}
