import type {Locale} from '@/i18n/routing';

export type Localized<T = string> = Record<Locale, T>;

/**
 * Verified café identity and contact facts sourced from `@s4l_cafe_volkovysk`
 * on Instagram and Yandex Maps (captured 2026-12-06).
 */
export const cafe = {
	monogram: 'S4L',
	nameLocalized: {
		ru: 'Кафе «Счастливые люди»',
		be: 'Кафэ «Шчаслівыя людзі»',
		en: 'Happy People Café',
	} satisfies Localized,
	brandTitle: {
		ru: 'Счастливые люди',
		be: 'Шчаслівыя людзі',
		en: 'Happy People',
	} satisfies Localized,
	brandEyebrow: {
		ru: 'Кафе · Волковыск',
		be: 'Кафэ · Ваўкавыск',
		en: 'Café · Volkovysk',
	} satisfies Localized,
	phone: '+375 29 582-34-85',
	phoneHref: 'tel:+375295823485',
	instagramHandle: '@s4l_cafe_volkovysk',
	instagram: 'https://www.instagram.com/s4l_cafe_volkovysk/',
	yandexMaps: 'https://yandex.by/maps/-/CPBFv8Ob',
	googleMaps: 'https://maps.google.com/?q=53.162415,24.462430',
	coordinates: {
		lat: 53.162415,
		lng: 24.46243,
		label: '53.1624° N, 24.4624° E',
	},
	openedDate: '2025-09-26',
	hours: {
		opens: '10:00',
		closes: '22:00',
		display: {
			ru: 'Ежедневно 10:00–22:00',
			be: 'Штодзень 10:00–22:00',
			en: 'Daily 10:00–22:00',
		} satisfies Localized,
	},
	lunchCombo: {
		opens: '11:00',
		closes: '16:00',
		priceByn: 13,
		displayHours: {
			ru: 'Ежедневно 11:00–16:00',
			be: 'Штодзень 11:00–16:00',
			en: 'Daily 11:00–16:00',
		} satisfies Localized,
	},
	address: {
		ru: 'ул. Ленина, 9а, Волковыск',
		be: 'вул. Леніна, 9а, Ваўкавыск',
		en: '9a Lenina St, Volkovysk',
	} satisfies Localized,
	addressFull: {
		ru: 'г. Волковыск, ул. Ленина, 9а (площадь Ленина)',
		be: 'г. Ваўкавыск, вул. Леніна, 9а (плошча Леніна)',
		en: '9a Lenina St (Lenin Square), Volkovysk, Belarus',
	} satisfies Localized,
} as const;
