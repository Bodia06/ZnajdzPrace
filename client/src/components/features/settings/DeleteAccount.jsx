'use client'

import { useState } from 'react'
import SettingsSection from './SettingsSection'
import SubmitButton from './SubmitButton'
import FormAlert from '@/components/features/auth/fields/FormAlert'
import PasswordField from '@/components/features/auth/fields/PasswordField'
import AlertIcon from '@/components/ui/icons/AlertIcon'
import { FORM_STATUS, HTTP_STATUS, SETTINGS_DATA, SETTINGS_IDS } from '@/constants'
import useAuth from '@/hooks/auth/useAuth'
import useSettingsForm from '@/hooks/settings/useSettingsForm'
import { deleteAccount } from '@/services/api/account'
import { deleteAccountSchema } from '@/utils/validation/account'

const { danger, errors: errorTexts, showPassword, hidePassword } = SETTINGS_DATA

const STATUS_ERRORS = { [HTTP_STATUS.forbidden]: { currentPassword: 'wrongPassword' } }

export default function DeleteAccount() {
	const { signOut } = useAuth()
	const [open, setOpen] = useState(false)

	const { values, errors, status, alert, setValue, submit, reset } = useSettingsForm({
		initial: { currentPassword: '' },
		schema: deleteAccountSchema,
		request: deleteAccount,
		statusErrors: STATUS_ERRORS,
		onDone: signOut
	})

	const close = () => {
		reset()
		setOpen(false)
	}

	return (
		<SettingsSection
			id={SETTINGS_IDS.danger}
			icon={<AlertIcon />}
			title={danger.title}
			text={danger.text}
			tone='danger'
		>
			{open ? (
				<form onSubmit={submit} noValidate className='flex flex-col gap-4'>
					<FormAlert message={alert && errorTexts[alert]} />
					<PasswordField
						texts={danger.confirmField}
						showLabel={showPassword}
						hideLabel={hidePassword}
						value={values.currentPassword}
						onChange={(event) => setValue('currentPassword')(event.target.value)}
						error={errors.currentPassword && errorTexts[errors.currentPassword]}
					/>
					<div className='flex flex-wrap items-center gap-3'>
						<SubmitButton variant='danger' pending={status === FORM_STATUS.submitting}>
							{danger.confirm}
						</SubmitButton>
						<button
							type='button'
							onClick={close}
							className='min-h-12 cursor-pointer rounded-2xl px-5 text-sm font-bold text-ink transition hover:bg-page'
						>
							{danger.cancel}
						</button>
					</div>
				</form>
			) : (
				<button
					type='button'
					onClick={() => setOpen(true)}
					className='min-h-12 cursor-pointer self-start rounded-2xl bg-red-50 px-6 text-sm font-extrabold text-red-700 transition hover:bg-red-100'
				>
					{danger.open}
				</button>
			)}
		</SettingsSection>
	)
}
