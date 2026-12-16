import { NextResponse } from 'next/server'
import { API_URL } from '@/config'
import { AUTH_ROLES } from '@/constants/auth/modes'
import { LINKS } from '@/constants/layout/links'

const SERVER_COOKIE = '__Host-session'
const LOCAL_COOKIE = 'session'

const ACCESS = [
	{ pattern: /^\/analysis-cv\/?$/, role: AUTH_ROLES.candidate },
	{ pattern: /^\/favorites\/?$/, role: AUTH_ROLES.candidate },
	{ pattern: /^\/applications\/?$/, role: AUTH_ROLES.employer },
	{ pattern: /^\/my-applications\/?$/, role: AUTH_ROLES.candidate },
	{ pattern: /^\/offers\/mine\/?$/, role: AUTH_ROLES.employer },
	{ pattern: /^\/offers\/new\/?$/, role: AUTH_ROLES.employer },
	{ pattern: /^\/offers\/[^/]+\/edit\/?$/, role: AUTH_ROLES.employer },
	{ pattern: /^\/messages(\/[^/]+)?\/?$/, role: null },
	{ pattern: /^\/settings\/?$/, role: null }
]

async function readSession(request) {
	const token =
		request.cookies.get(SERVER_COOKIE)?.value ?? request.cookies.get(LOCAL_COOKIE)?.value
	if (!token) return null

	try {
		const res = await fetch(`${API_URL}/auth/session`, {
			headers: { cookie: `${SERVER_COOKIE}=${token}` },
			cache: 'no-store'
		})
		return res.ok ? await res.json() : null
	} catch {
		return null
	}
}

export async function proxy(request) {
	const rule = ACCESS.find(({ pattern }) => pattern.test(request.nextUrl.pathname))
	if (!rule) return NextResponse.next()

	const session = await readSession(request)
	if (!session) return NextResponse.redirect(new URL(LINKS.LOGIN, request.url))
	if (rule.role && session.role !== rule.role) {
		return NextResponse.redirect(new URL(LINKS.HOME, request.url))
	}

	return NextResponse.next()
}

export const config = {
	matcher: ['/analysis-cv', '/favorites', '/applications', '/my-applications', '/offers/mine', '/offers/new', '/offers/:id/edit', '/messages', '/messages/:id', '/settings']
}
