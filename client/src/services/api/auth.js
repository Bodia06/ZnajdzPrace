import { bffApi } from './client'

const authApi = (path, options) => bffApi(`/api/auth${path}`, options)

export const loginRequest = (payload) => authApi('/login', { method: 'POST', body: payload })

export const registerRequest = (payload) => authApi('/register', { method: 'POST', body: payload })

export const sessionRequest = () => authApi('/session')

export const logoutRequest = () => authApi('/logout', { method: 'POST' })
