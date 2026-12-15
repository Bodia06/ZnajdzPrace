import { z } from 'zod'
import { email, nip, personName, requiredText } from './auth.js'

export const COMPANY_DESCRIPTION_MAX = 2000
export const COMPANY_WEBSITE_MAX = 2048

const isWebUrl = (value: string) => {
	try {
		return ['http:', 'https:'].includes(new URL(value).protocol)
	} catch {
		return false
	}
}

const emptyToNull = (value: unknown) => (typeof value === 'string' && value.trim() === '' ? null : value)

export const websiteSchema = z.preprocess(
	emptyToNull,
	z.string().trim().max(COMPANY_WEBSITE_MAX).refine(isWebUrl, 'Invalid website URL').nullable()
)

const descriptionSchema = z.preprocess(
	emptyToNull,
	z.string().trim().max(COMPANY_DESCRIPTION_MAX).nullable()
)

const currentPassword = z.string().min(1).max(128)

export const candidateProfileSchema = z.object({
	firstName: personName,
	lastName: personName
})

export const employerProfileSchema = z.object({
	companyName: requiredText.refine((value) => !value.includes('\0'), 'Invalid company name'),
	nip,
	companyDescription: descriptionSchema,
	companyWebsite: websiteSchema
})

export const emailChangeSchema = z.object({ email, currentPassword })

export const passwordChangeSchema = z.object({
	currentPassword,
	newPassword: z.string().min(8).max(128)
})

export const deleteAccountSchema = z.object({ currentPassword })
