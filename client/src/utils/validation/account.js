import { z } from 'zod'
import { COMPANY_DESCRIPTION_MAX, COMPANY_WEBSITE_MAX, MAX_COMPANY_LENGTH } from '@/constants'
import { safeWebUrl } from '@/lib/url'
import { nip, password } from './auth'
import { email, optionalText, personName, requiredText } from './fields'

const currentPassword = z.string().min(1, 'required')

const website = z
	.string()
	.trim()
	.max(COMPANY_WEBSITE_MAX, 'tooLong')
	.refine((value) => value === '' || safeWebUrl(value) !== null, 'website')

export const candidateProfileSchema = z.object({ firstName: personName, lastName: personName })

export const employerIdentitySchema = z.object({
	companyName: requiredText(MAX_COMPANY_LENGTH),
	nip
})

export const companyProfileSchema = z.object({
	companyDescription: optionalText(COMPANY_DESCRIPTION_MAX),
	companyWebsite: website
})

export const emailChangeSchema = z.object({ email, currentPassword })

export const passwordChangeSchema = z
	.object({ currentPassword, newPassword: password, confirm: z.string().min(1, 'required') })
	.refine((values) => values.newPassword === values.confirm, {
		error: 'mismatch',
		path: ['confirm'],
		when: ({ value }) => typeof value.newPassword === 'string' && typeof value.confirm === 'string'
	})
	.transform(({ currentPassword: current, newPassword }) => ({ currentPassword: current, newPassword }))

export const deleteAccountSchema = z.object({ currentPassword })
