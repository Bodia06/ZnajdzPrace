import { api } from './client'

const accountApi = (path, options) => api(`/api/account${path}`, { baseUrl: '', ...options })

export const getAccount = (options) => accountApi('', options)

export const updateProfile = (payload) => accountApi('/profile', { method: 'PATCH', body: payload })

export const changeEmail = (payload) => accountApi('/email', { method: 'PATCH', body: payload })

export const changePassword = (payload) => accountApi('/password', { method: 'PUT', body: payload })

export const deleteAccount = (payload) => accountApi('', { method: 'DELETE', body: payload })

export const uploadLogo = (file) => {
	const body = new FormData()
	body.append('file', file)
	return accountApi('/logo', { method: 'PUT', body })
}

export const removeLogo = () => accountApi('/logo', { method: 'DELETE' })
