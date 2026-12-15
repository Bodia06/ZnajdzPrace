export const APPLICATION_HISTORY_DATA = {
	meta: 'Moje aplikacje',
	title: 'Moje aplikacje',
	description: 'Oferty, na które wysłałeś CV, wraz z datami zgłoszeń.',
	loading: 'Ładowanie historii…',
	count: { one: 'aplikacja', few: 'aplikacje', many: 'aplikacji' },
	pageSize: 8,
	stats: { total: 'Wysłane', available: 'Aktywne oferty', unavailable: 'Niedostępne' },
	relative: { today: 'Dzisiaj', yesterday: 'Wczoraj', daysAgo: 'dni temu', maxDays: 7 },
	empty: {
		title: 'Nie wysłałeś jeszcze żadnej aplikacji',
		text: 'Wybierz ofertę, dołącz CV w formacie PDF, a zgłoszenie pojawi się tutaj.',
		action: 'Przeglądaj oferty'
	},
	guest: {
		title: 'Zaloguj się jako kandydat',
		text: 'Historia aplikacji jest dostępna tylko dla kont kandydatów.',
		action: 'Zaloguj się'
	},
	employer: {
		title: 'Ta strona jest dla kandydatów',
		text: 'Konto pracodawcy nie ma historii aplikacji. Zobacz zgłoszenia na swoje oferty.',
		action: 'Otrzymane aplikacje'
	},
	error: {
		title: 'Nie udało się pobrać historii',
		text: 'Sprawdź połączenie i spróbuj ponownie.',
		retry: 'Spróbuj ponownie'
	},
	pagination: {
		label: 'Paginacja historii aplikacji',
		prev: 'Poprzednia strona',
		next: 'Następna strona',
		page: 'Strona'
	},
	row: {
		submitted: 'Zgłoszono',
		sent: 'Wysłano',
		unavailable: 'Oferta niedostępna',
		unavailableHint: 'Ta oferta została usunięta lub ukryta przez pracodawcę.',
		view: 'Zobacz ofertę'
	}
}
