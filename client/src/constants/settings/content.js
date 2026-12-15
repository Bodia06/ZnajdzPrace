export const SETTINGS_DATA = {
	meta: 'Ustawienia',
	title: 'Ustawienia konta',
	description: 'Zarządzaj danymi profilu, adresem e-mail i hasłem.',
	roles: { candidate: 'Kandydat', employer: 'Pracodawca' },
	nav: {
		label: 'Sekcje ustawień',
		profile: 'Dane profilu',
		company: 'Profil firmy',
		email: 'E-mail',
		password: 'Hasło',
		danger: 'Usuń konto'
	},
	loading: 'Ładowanie ustawień…',
	error: {
		title: 'Nie udało się pobrać ustawień',
		text: 'Sprawdź połączenie i spróbuj ponownie.',
		retry: 'Spróbuj ponownie'
	},
	saved: 'Zapisano zmiany.',
	submitting: 'Zapisywanie…',
	errors: {
		required: 'To pole jest wymagane.',
		tooLong: 'Wartość jest zbyt długa.',
		name: 'Użyj tylko liter, spacji i znaków . ’ -',
		email: 'Podaj poprawny adres e-mail.',
		emailTaken: 'Ten adres e-mail jest już zajęty.',
		nip: 'Podaj poprawny numer NIP.',
		passwordShort: 'Hasło musi mieć co najmniej 8 znaków.',
		passwordLong: 'Hasło może mieć maksymalnie 128 znaków.',
		mismatch: 'Hasła nie są takie same.',
		wrongPassword: 'Nieprawidłowe hasło.',
		website: 'Podaj poprawny adres, np. https://firma.pl.',
		invalid: 'Nieprawidłowa wartość.',
		server: 'Nie udało się zapisać zmian. Spróbuj ponownie.'
	},
	profile: {
		title: 'Dane profilu',
		text: 'Te dane widzą pracodawcy i kandydaci.',
		fields: {
			firstName: { label: 'Imię', name: 'firstName', autoComplete: 'given-name' },
			lastName: { label: 'Nazwisko', name: 'lastName', autoComplete: 'family-name' },
			companyName: { label: 'Nazwa firmy', name: 'companyName', autoComplete: 'organization' },
			nip: { label: 'NIP', name: 'nip', autoComplete: 'off', inputMode: 'numeric' }
		},
		submit: 'Zapisz dane'
	},
	company: {
		title: 'Profil firmy',
		text: 'Logo, opis i strona WWW pojawią się na dole ogłoszeń Twojej firmy.',
		description: {
			label: 'Opis firmy',
			name: 'companyDescription',
			placeholder: 'Czym zajmuje się Twoja firma?'
		},
		website: {
			label: 'Adres WWW',
			name: 'companyWebsite',
			placeholder: 'https://firma.pl',
			autoComplete: 'url',
			inputMode: 'url'
		},
		logo: {
			label: 'Logo firmy',
			hint: 'PNG, JPEG lub WebP, maksymalnie 512 KB.',
			choose: 'Wybierz logo',
			change: 'Zmień logo',
			remove: 'Usuń logo',
			uploading: 'Przesyłanie…',
			errors: {
				type: 'Logo musi być plikiem PNG, JPEG lub WebP.',
				size: 'Logo może mieć maksymalnie 512 KB.',
				server: 'Nie udało się zapisać logo. Spróbuj ponownie.'
			}
		},
		submit: 'Zapisz profil firmy'
	},
	email: {
		title: 'Adres e-mail',
		text: 'Aby zmienić adres, potwierdź zmianę hasłem.',
		fields: {
			email: { label: 'Nowy adres e-mail', name: 'email', autoComplete: 'email' },
			currentPassword: {
				label: 'Obecne hasło',
				name: 'currentPassword',
				autoComplete: 'current-password'
			}
		},
		submit: 'Zmień e-mail'
	},
	password: {
		title: 'Hasło',
		text: 'Po zmianie hasła zostaniesz wylogowany na innych urządzeniach.',
		fields: {
			currentPassword: {
				label: 'Obecne hasło',
				name: 'currentPassword',
				autoComplete: 'current-password'
			},
			newPassword: { label: 'Nowe hasło', name: 'newPassword', autoComplete: 'new-password' },
			confirm: { label: 'Powtórz nowe hasło', name: 'confirm', autoComplete: 'new-password' }
		},
		submit: 'Zmień hasło'
	},
	danger: {
		title: 'Usuń konto',
		text: 'Konto, Twoje oferty i zapisane ogłoszenia zostaną usunięte na stałe.',
		open: 'Usuń konto',
		confirmField: {
			label: 'Hasło',
			name: 'currentPassword',
			autoComplete: 'current-password'
		},
		confirm: 'Tak, usuń konto',
		cancel: 'Anuluj'
	},
	showPassword: 'Pokaż hasło',
	hidePassword: 'Ukryj hasło'
}
