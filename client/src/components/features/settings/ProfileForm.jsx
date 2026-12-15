'use client'

import FormActions from './FormActions'
import SettingsSection from './SettingsSection'
import AuthField from '@/components/features/auth/fields/AuthField'
import FormAlert from '@/components/features/auth/fields/FormAlert'
import UserIcon from '@/components/ui/icons/UserIcon'
import { AUTH_ROLES, FORM_STATUS, SETTINGS_DATA, SETTINGS_IDS } from '@/constants'
import useSettingsForm from '@/hooks/settings/useSettingsForm'
import { updateProfile } from '@/services/api/account'
import { candidateProfileSchema, employerIdentitySchema } from '@/utils/validation/account'

const { profile, errors: errorTexts } = SETTINGS_DATA

export default function ProfileForm({ account, onSaved }) {
	const isCandidate = account.role === AUTH_ROLES.candidate

	const { values, errors, status, alert, setValue, submit } = useSettingsForm({
		initial: isCandidate
			? { firstName: account.firstName ?? '', lastName: account.lastName ?? '' }
			: { companyName: account.companyName ?? '', nip: account.nip ?? '' },
		schema: isCandidate ? candidateProfileSchema : employerIdentitySchema,
		request: (data) =>
			updateProfile(
				isCandidate
					? data
					: {
							...data,
							companyDescription: account.companyDescription ?? '',
							companyWebsite: account.companyWebsite ?? ''
						}
			),
		onDone: onSaved
	})

	const field = (name) => ({
		...profile.fields[name],
		value: values[name],
		onChange: (event) => setValue(name)(event.target.value),
		error: errors[name] && errorTexts[errors[name]]
	})

	return (
		<SettingsSection
			id={SETTINGS_IDS.profile}
			icon={<UserIcon />}
			title={profile.title}
			text={profile.text}
		>
			<form onSubmit={submit} noValidate className='flex flex-col gap-4'>
				<FormAlert message={alert && errorTexts[alert]} />
				{isCandidate ? (
					<div className='grid gap-3 min-[480px]:grid-cols-2'>
						<AuthField {...field('firstName')} type='text' />
						<AuthField {...field('lastName')} type='text' />
					</div>
				) : (
					<div className='grid gap-3 min-[480px]:grid-cols-[3fr_2fr]'>
						<AuthField {...field('companyName')} type='text' />
						<AuthField {...field('nip')} type='text' />
					</div>
				)}
				<FormActions
					pending={status === FORM_STATUS.submitting}
					done={status === FORM_STATUS.done}
					label={profile.submit}
				/>
			</form>
		</SettingsSection>
	)
}
