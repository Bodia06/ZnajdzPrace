'use client'

import { useId } from 'react'
import FormActions from './FormActions'
import LogoPicker from './LogoPicker'
import SettingsSection from './SettingsSection'
import AuthField from '@/components/features/auth/fields/AuthField'
import FormAlert from '@/components/features/auth/fields/FormAlert'
import FieldMessage from '@/components/ui/FieldMessage'
import BuildingIcon from '@/components/ui/icons/BuildingIcon'
import { COMPANY_DESCRIPTION_MAX, FORM_STATUS, SETTINGS_DATA, SETTINGS_IDS } from '@/constants'
import useSettingsForm from '@/hooks/settings/useSettingsForm'
import { updateProfile } from '@/services/api/account'
import { companyProfileSchema } from '@/utils/validation/account'

const { company, errors: errorTexts } = SETTINGS_DATA

export default function CompanyProfileForm({ account, onSaved }) {
	const descriptionId = useId()
	const messageId = `${descriptionId}-message`

	const { values, errors, status, alert, setValue, submit } = useSettingsForm({
		initial: {
			companyDescription: account.companyDescription ?? '',
			companyWebsite: account.companyWebsite ?? ''
		},
		schema: companyProfileSchema,
		request: (data) =>
			updateProfile({ companyName: account.companyName, nip: account.nip, ...data }),
		onDone: (data) =>
			onSaved({
				companyDescription: data.companyDescription || null,
				companyWebsite: data.companyWebsite || null
			})
	})

	const descriptionError = errors.companyDescription && errorTexts[errors.companyDescription]

	return (
		<SettingsSection
			id={SETTINGS_IDS.company}
			icon={<BuildingIcon />}
			title={company.title}
			text={company.text}
		>
			<LogoPicker
				name={account.companyName}
				logoUrl={account.logoUrl}
				onChanged={(logoUrl) => onSaved({ logoUrl })}
			/>
			<form onSubmit={submit} noValidate className='flex flex-col gap-4'>
				<FormAlert message={alert && errorTexts[alert]} />
				<div className='flex min-w-0 flex-col gap-1.5'>
					<label htmlFor={descriptionId} className='text-sm font-bold text-ink'>
						{company.description.label}
					</label>
					<textarea
						id={descriptionId}
						name={company.description.name}
						rows={5}
						value={values.companyDescription}
						placeholder={company.description.placeholder}
						aria-invalid={Boolean(descriptionError) || undefined}
						aria-describedby={descriptionError ? messageId : undefined}
						onChange={(event) => setValue('companyDescription')(event.target.value)}
						className={`min-w-0 resize-y rounded-2xl border-[1.5px] bg-page/70 px-4 py-3.5 text-base font-medium text-ink transition outline-none placeholder:text-subtle focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10 ${
							descriptionError ? 'border-red-500 bg-red-50' : 'border-ink/10'
						}`}
					/>
					<div className='flex items-start justify-between gap-3'>
						<div className='min-w-0 flex-1'>
							<FieldMessage id={messageId} error={descriptionError} />
						</div>
						<span className='shrink-0 text-xs font-medium text-muted'>
							{values.companyDescription.length} / {COMPANY_DESCRIPTION_MAX}
						</span>
					</div>
				</div>
				<AuthField
					{...company.website}
					type='url'
					value={values.companyWebsite}
					onChange={(event) => setValue('companyWebsite')(event.target.value)}
					error={errors.companyWebsite && errorTexts[errors.companyWebsite]}
				/>
				<FormActions
					pending={status === FORM_STATUS.submitting}
					done={status === FORM_STATUS.done}
					label={company.submit}
				/>
			</form>
		</SettingsSection>
	)
}
