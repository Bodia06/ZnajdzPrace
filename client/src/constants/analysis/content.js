export const CV_ANALYSIS_TIMEOUT_MS = 75_000

export const CV_ANALYSIS_DATA = {
	meta: 'Analiza CV',
	title: { before: 'Sprawdź, jak', highlight: 'mocne', after: 'jest Twoje CV' },
	text: 'Prześlij swoje CV, a AI oceni je i podpowie, co warto poprawić.',
	badge: { label: 'AI', text: 'Analiza CV – za darmo' },
	features: [
		{ tone: 'primary', number: '01', title: 'Ocena ogólna', text: 'Od razu wiesz, na jakim poziomie jest Twoje CV.' },
		{ tone: 'accent', number: '02', title: 'Mocne strony', text: 'Zobacz, co już działa na Twoją korzyść.' },
		{ tone: 'dark', number: '03', title: 'Porady', text: 'Dowiedz się, co poprawić przed wysłaniem.' }
	],
	again: 'Nowe CV',
	picker: {
		drop: 'Przeciągnij tutaj swoje CV',
		formats: 'PDF, maksymalnie 5 MB',
		choose: 'Wybierz plik',
		change: 'Zmień plik',
		hint: 'PDF, maksymalnie 5 MB. Plik zostanie przesłany do usługi OpenRouter i dostawcy modelu AI w celu analizy; nie zapisujemy go.'
	},
	submit: 'Przeanalizuj CV',
	pending: {
		title: 'Analizujemy Twoje CV…',
		text: 'Może to potrwać do minuty. Nie zamykaj tej strony.',
		stages: [
			'Czytamy dokument',
			'Sprawdzamy doświadczenie',
			'Oceniamy strukturę i język',
			'Przygotowujemy porady'
		]
	},
	result: {
		badge: { label: 'AI', text: 'Analiza zakończona' },
		title: { before: 'Twój', highlight: 'wynik' },
		outOf: 'na 100',
		levels: [
			{ min: 75, label: 'Mocne CV' },
			{ min: 50, label: 'Dobra baza' },
			{ min: 0, label: 'Wymaga pracy' }
		],
		strengths: 'Mocne strony',
		tips: 'Co poprawić',
		disclaimer: 'Ocena jest generowana przez AI i może zawierać błędy.'
	},
	errors: {
		unreadable: 'Nie udało się odczytać tego pliku. Sprawdź, czy PDF nie jest uszkodzony, pusty lub zabezpieczony hasłem.',
		not_cv: 'Ten dokument nie wygląda na CV. Wybierz inny plik.',
		busy: 'Usługa analizy jest teraz przeciążona. Spróbuj ponownie za kilka minut.',
		timeout: 'Analiza trwała zbyt długo. Spróbuj ponownie.',
		unauthorized: 'Sesja wygasła. Zaloguj się ponownie.',
		forbidden: 'Analiza CV jest dostępna tylko dla kont kandydatów.',
		tooManyRequests: 'Wykorzystano limit analiz. Spróbuj ponownie za godzinę.',
		network: 'Nie udało się połączyć z serwerem. Sprawdź połączenie i spróbuj ponownie.',
		offer_not_found: 'Ta oferta nie jest już dostępna. Usuń ją, aby zrobić zwykłą analizę CV.',
		unavailable: 'Usługa analizy jest chwilowo niedostępna. Spróbuj ponownie później.'
	}
}

export const CV_MATCH_DATA = {
	...CV_ANALYSIS_DATA,
	title: { before: 'Sprawdź, jak', highlight: 'pasujesz', after: 'do tej oferty' },
	text: 'Prześlij swoje CV, a AI porówna je z wymaganiami oferty i podpowie, czego brakuje.',
	badge: { label: 'AI', text: 'Dopasowanie do oferty' },
	features: [
		{ tone: 'primary', number: '01', title: 'Spełniasz', text: 'Zobacz, które wymagania oferty pokrywa Twoje CV.' },
		{ tone: 'accent', number: '02', title: 'Brakuje', text: 'Sprawdź, czego rekruter nie znajdzie w Twoim CV.' },
		{ tone: 'dark', number: '03', title: 'Co poprawić', text: 'Dostosuj CV do oferty, zanim zaaplikujesz.' }
	],
	submit: 'Sprawdź dopasowanie',
	offer: {
		clear: 'Usuń ofertę i zrób zwykłą analizę',
		apply: 'Aplikuj',
		missing: 'Ta oferta nie jest już dostępna. Możesz zrobić zwykłą analizę CV.'
	},
	pending: {
		...CV_ANALYSIS_DATA.pending,
		title: 'Porównujemy CV z ofertą…',
		stages: [
			'Czytamy dokument',
			'Sprawdzamy wymagania oferty',
			'Porównujemy umiejętności',
			'Przygotowujemy porady'
		]
	},
	result: {
		...CV_ANALYSIS_DATA.result,
		title: { before: 'Twoje', highlight: 'dopasowanie' },
		levels: [
			{ min: 75, label: 'Świetne dopasowanie' },
			{ min: 50, label: 'Dobre dopasowanie' },
			{ min: 0, label: 'Słabe dopasowanie' }
		],
		strengths: 'Spełniasz',
		missing: 'Brakuje'
	}
}
