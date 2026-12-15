export const CV_MAX_BYTES = 5 * 1024 * 1024
export const CV_TYPE = 'application/pdf'
export const CV_ACCEPT = `${CV_TYPE},.pdf`

export const CV_ERRORS = {
	required: 'Wybierz plik CV w formacie PDF.',
	type: 'CV musi być plikiem PDF.',
	size: 'CV może mieć maksymalnie 5 MB.',
	empty: 'Wybrany plik jest pusty.'
}

export const APPLY_ERRORS = {
	unauthorized: 'Sesja wygasła. Zaloguj się ponownie, aby aplikować.',
	forbidden: 'Tylko konta kandydatów mogą aplikować na oferty.',
	conflict: 'Już aplikowałeś na tę ofertę.',
	notFound: 'Ta oferta jest już niedostępna.',
	payloadTooLarge: CV_ERRORS.size,
	unsupportedMediaType: CV_ERRORS.type,
	badRequest: CV_ERRORS.required,
	network: 'Nie udało się połączyć z serwerem. Sprawdź połączenie i spróbuj ponownie.',
	server: 'Nie udało się wysłać aplikacji. Spróbuj ponownie za chwilę.'
}
