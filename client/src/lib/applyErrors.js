import { APPLY_ERRORS, HTTP_STATUS } from '@/constants'

const STATUS_ERRORS = {
	[HTTP_STATUS.badRequest]: APPLY_ERRORS.badRequest,
	[HTTP_STATUS.unauthorized]: APPLY_ERRORS.unauthorized,
	[HTTP_STATUS.forbidden]: APPLY_ERRORS.forbidden,
	[HTTP_STATUS.notFound]: APPLY_ERRORS.notFound,
	[HTTP_STATUS.conflict]: APPLY_ERRORS.conflict,
	[HTTP_STATUS.payloadTooLarge]: APPLY_ERRORS.payloadTooLarge,
	[HTTP_STATUS.unsupportedMediaType]: APPLY_ERRORS.unsupportedMediaType
}

export const getApplyErrorMessage = (error) =>
	error.isNetwork || error.status === HTTP_STATUS.badGateway
		? APPLY_ERRORS.network
		: (STATUS_ERRORS[error.status] ?? APPLY_ERRORS.server)
