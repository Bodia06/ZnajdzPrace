export const MY_OFFERS_DATA = {
	meta: 'Moje oferty',
	title: 'Moje oferty',
	description: 'Zarządzaj ogłoszeniami swojej firmy: edytuj, ukrywaj i usuwaj.',
	add: 'Dodaj ofertę',
	loading: 'Ładowanie ofert…',
	empty: {
		title: 'Nie masz jeszcze żadnych ofert',
		text: 'Dodaj pierwszą ofertę, a pojawi się tutaj i na liście ogłoszeń.',
		action: 'Dodaj ofertę'
	},
	guest: {
		title: 'Zaloguj się jako pracodawca',
		text: 'Panel ofert jest dostępny tylko dla kont pracodawców.',
		action: 'Zaloguj się'
	},
	candidate: {
		title: 'Ta strona jest dla pracodawców',
		text: 'Konto kandydata nie zarządza ofertami. Przeglądaj ogłoszenia.',
		action: 'Przeglądaj oferty'
	},
	error: {
		title: 'Nie udało się pobrać ofert',
		text: 'Sprawdź połączenie i spróbuj ponownie.',
		retry: 'Spróbuj ponownie'
	},
	count: { one: 'oferta', few: 'oferty', many: 'ofert' },
	row: {
		added: 'Dodano',
		validUntil: 'Ważna do',
		saved: { one: 'zapis', few: 'zapisy', many: 'zapisów' },
		visible: 'Aktywna',
		hidden: 'Ukryta',
		view: 'Zobacz',
		edit: 'Edytuj',
		hide: 'Ukryj',
		show: 'Pokaż',
		remove: 'Usuń',
		confirmRemove: 'Usunąć na stałe?',
		confirm: 'Tak, usuń',
		cancel: 'Anuluj',
		actionError: 'Nie udało się wykonać akcji. Spróbuj ponownie.'
	},
	pagination: { label: 'Paginacja ofert', prev: 'Poprzednia strona', next: 'Następna strona', page: 'Strona' }
}

export const OFFER_EDIT_DATA = {
	meta: 'Edytuj ofertę',
	title: { before: 'Edytuj', highlight: 'ofertę pracy', after: '' },
	text: 'Zmień dane, przejdź przez cztery kroki i zapisz zmiany.',
	nav: { submit: 'Zapisz zmiany', submitting: 'Zapisywanie…' },
	errors: { server: 'Nie udało się zapisać zmian. Spróbuj ponownie.' },
	loading: 'Ładowanie oferty…',
	notFound: {
		title: 'Nie znaleziono oferty',
		text: 'Oferta nie istnieje albo nie należy do Twojego konta.',
		action: 'Moje oferty'
	},
	forbidden: {
		title: 'Ta strona jest dla pracodawców',
		text: 'Zaloguj się na konto pracodawcy, aby edytować oferty.',
		action: 'Zaloguj się'
	}
}
