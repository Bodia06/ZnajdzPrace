'use client'

import FormActions from './FormActions'
import SettingsSection from './SettingsSection'
import AuthField from '@/components/features/auth/fields/AuthField'
import FormAlert from '@/components/features/auth/fields/FormAlert'
import PasswordField from '@/components/features/auth/fields/PasswordField'
import MailIcon from '@/components/ui/icons/MailIcon'
import { FORM_STATUS, HTTP_STATUS, SETTINGS_DATA, SETTINGS_IDS } from '@/constants'
import useSettingsForm from '@/hooks/settings/useSettingsForm'
import { changeEmail } from '@/services/api/account'
import { emailChangeSchema } from '@/utils/validation/account'

const { email: texts, errors: errorTexts, showPassword, hidePassword } = SETTINGS_DATA

const STATUS_ERRORS = {
	[HTTP_STATUS.forbidden]: { currentPassword: 'wrongPassword' },
	[HTTP_STATUS.conflict]: { email: 'emailTaken' }
}

export default function EmailForm({ account, onSaved }) {
	const { values, errors, status, alert, setValue, submit } = useSettingsForm({
		initial: { email: account.email, currentPassword: '' },
		schema: emailChangeSchema,
		request: changeEmail,
		statusErrors: STATUS_ERRORS,
		clearOnDone: ['currentPassword'],
		onDone: ({ email }) => onSaved({ email })
	})

	const message = (name) => errors[name] && errorTexts[errors[name]]

	return (
		<SettingsSection
			id={SETTINGS_IDS.email}
			icon={<MailIcon />}
			title={texts.title}
			text={texts.text}
		>
			<form onSubmit={submit} noValidate className='flex flex-col gap-4'>
				<FormAlert message={alert && errorTexts[alert]} />
				<AuthField
					{...texts.fields.email}
					type='email'
					value={values.email}
					onChange={(event) => setValue('email')(event.target.value)}
					error={message('email')}
				/>
				<PasswordField
					texts={texts.fields.currentPassword}
					showLabel={showPassword}
					hideLabel={hidePassword}
					value={values.currentPassword}
					onChange={(event) => setValue('currentPassword')(event.target.value)}
					error={message('currentPassword')}
				/>
				<FormActions
					pending={status === FORM_STATUS.submitting}
					done={status === FORM_STATUS.done}
					label={texts.submit}
				/>
			</form>
		</SettingsSection>
	)
}
