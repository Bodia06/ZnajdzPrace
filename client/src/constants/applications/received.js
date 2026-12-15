export const RECEIVED_APPLICATIONS_DATA = {
	meta: 'Aplikacje',
	title: 'Otrzymane aplikacje',
	description: 'Kandydaci, którzy zgłosili się na Twoje oferty, wraz z ich CV.',
	loading: 'Ładowanie aplikacji…',
	count: { one: 'aplikacja', few: 'aplikacje', many: 'aplikacji' },
	newWindowHours: 48,
	stats: {
		total: 'Wszystkie aplikacje',
		fresh: 'Nowe (48 h)',
		offers: 'Oferty'
	},
	toolbar: {
		label: 'Filtry aplikacji',
		title: 'Filtry',
		search: 'Szukaj kandydata',
		searchPlaceholder: 'Imię, nazwisko lub e-mail',
		offer: 'Oferta',
		allOffers: 'Wszystkie oferty',
		sort: 'Sortowanie',
		sortNewest: 'Najnowsze',
		sortOldest: 'Najstarsze',
		sortName: 'Nazwisko A–Z',
		clear: 'Wyczyść filtry',
		clearSearch: 'Wyczyść wyszukiwanie',
		showing: 'Wyświetlono',
		of: 'z'
	},
	noResults: {
		title: 'Brak aplikacji dla tych filtrów',
		text: 'Zmień wyszukiwaną frazę albo wybierz inną ofertę.'
	},
	empty: {
		title: 'Nie masz jeszcze żadnych aplikacji',
		text: 'Gdy kandydat wyśle CV na Twoją ofertę, pojawi się tutaj.',
		action: 'Moje oferty'
	},
	guest: {
		title: 'Zaloguj się jako pracodawca',
		text: 'Aplikacje są dostępne tylko dla kont pracodawców.',
		action: 'Zaloguj się'
	},
	candidate: {
		title: 'Ta strona jest dla pracodawców',
		text: 'Konto kandydata nie ma listy otrzymanych aplikacji. Przeglądaj ogłoszenia.',
		action: 'Przeglądaj oferty'
	},
	error: {
		title: 'Nie udało się pobrać aplikacji',
		text: 'Sprawdź połączenie i spróbuj ponownie.',
		retry: 'Spróbuj ponownie'
	},
	pageSize: 8,
	pagination: {
		label: 'Paginacja aplikacji',
		prev: 'Poprzednia strona',
		next: 'Następna strona',
		page: 'Strona'
	},
	row: {
		offer: 'Oferta',
		offerRemoved: 'usunięta',
		submitted: 'Zgłoszono',
		fresh: 'NOWA',
		noName: 'Kandydat bez podanego imienia',
		openCv: 'Otwórz CV',
		newTab: 'otwiera się w nowej karcie',
		viewOffer: 'Zobacz ofertę'
	}
}
