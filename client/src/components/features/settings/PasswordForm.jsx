'use client'

import FormActions from './FormActions'
import SettingsSection from './SettingsSection'
import FormAlert from '@/components/features/auth/fields/FormAlert'
import PasswordField from '@/components/features/auth/fields/PasswordField'
import LockIcon from '@/components/ui/icons/LockIcon'
import { FORM_STATUS, HTTP_STATUS, SETTINGS_DATA, SETTINGS_IDS } from '@/constants'
import useSettingsForm from '@/hooks/settings/useSettingsForm'
import { changePassword } from '@/services/api/account'
import { passwordChangeSchema } from '@/utils/validation/account'

const { password: texts, errors: errorTexts, showPassword, hidePassword } = SETTINGS_DATA

const INITIAL = { currentPassword: '', newPassword: '', confirm: '' }
const STATUS_ERRORS = { [HTTP_STATUS.forbidden]: { currentPassword: 'wrongPassword' } }

export default function PasswordForm() {
	const { values, errors, status, alert, setValue, submit } = useSettingsForm({
		initial: INITIAL,
		schema: passwordChangeSchema,
		request: changePassword,
		statusErrors: STATUS_ERRORS,
		clearOnDone: Object.keys(INITIAL)
	})

	const field = (name) => ({
		texts: texts.fields[name],
		showLabel: showPassword,
		hideLabel: hidePassword,
		value: values[name],
		onChange: (event) => setValue(name)(event.target.value),
		error: errors[name] && errorTexts[errors[name]]
	})

	return (
		<SettingsSection
			id={SETTINGS_IDS.password}
			icon={<LockIcon />}
			title={texts.title}
			text={texts.text}
		>
			<form onSubmit={submit} noValidate className='flex flex-col gap-4'>
				<FormAlert message={alert && errorTexts[alert]} />
				<PasswordField {...field('currentPassword')} />
				<div className='grid gap-3 min-[480px]:grid-cols-2'>
					<PasswordField {...field('newPassword')} />
					<PasswordField {...field('confirm')} />
				</div>
				<FormActions
					pending={status === FORM_STATUS.submitting}
					done={status === FORM_STATUS.done}
					label={texts.submit}
				/>
			</form>
		</SettingsSection>
	)
}
