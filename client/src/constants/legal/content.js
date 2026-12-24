const DEMO_SECTION = {
	title: 'To projekt demonstracyjny',
	text: 'ZnajdzPrace to przykładowy portal przygotowany do portfolio. Firmy i oferty pracy są fikcyjne, a serwis nie prowadzi prawdziwej rekrutacji.'
}

export const PRIVACY_DATA = {
	title: 'Polityka prywatności',
	description: 'Krótko o danych w wersji demonstracyjnej.',
	sections: [
		DEMO_SECTION,
		{
			title: 'Nie podawaj prawdziwych danych',
			text: 'Do testów użyj zmyślonego imienia, adresu e-mail i przykładowego CV.'
		},
		{
			title: 'Co zapisuje portal',
			text: 'Dane konta, wysłane CV, wiadomości z czatu i ulubione oferty. Hasło jest przechowywane wyłącznie w postaci zahaszowanej.'
		},
		{
			title: 'Analiza CV z AI',
			text: 'Plik wysłany do analizy trafia do zewnętrznej usługi AI. Portal nie zapisuje go na swoim serwerze.'
		},
		{
			title: 'Pliki cookie',
			text: 'Po zalogowaniu używamy pliku cookie, który podtrzymuje sesję. Mapa Google na stronie oferty może zapisywać własne pliki cookie.'
		}
	]
}

export const TERMS_DATA = {
	title: 'Regulamin',
	description: 'Proste zasady korzystania z wersji demonstracyjnej.',
	sections: [
		DEMO_SECTION,
		{
			title: 'Korzystanie z portalu',
			text: 'Możesz założyć konto testowe i wypróbować wszystkie funkcje. Korzystanie jest bezpłatne.'
		},
		{
			title: 'Czego nie dodawać',
			text: 'Nie dodawaj cudzych danych, treści obraźliwych ani niezgodnych z prawem.'
		},
		{
			title: 'Dostępność',
			text: 'Dane testowe i konta mogą zostać usunięte w każdej chwili, a portal może być czasowo niedostępny.'
		}
	]
}
