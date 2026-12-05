import {cafe} from '@/content/cafe';
import {site} from './site';
import type {Locale} from '@/i18n/routing';

/**
 * Structured data for the local café. Uses Schema.org `CafeOrCoffeeShop`
 * with verified address, coordinates, daily opening hours and menu URL.
 */
export function buildCafeJsonLd(locale: Locale) {
	const description =
		locale === 'ru'
			? 'Семейное кафе в центре Волковыска: фирменные блины, УФО-бургеры, драники, ланч-комбо, кофе, веранда и терраса на крыше.'
			: locale === 'be'
				? 'Сямейнае кафэ ў цэнтры Ваўкавыска: фірмовыя бліны, УФО-бургеры, дранікі, ланч-комба, кава, веранда і тэраса на даху.'
				: 'Family café in the heart of Volkovysk: signature crepes, UFO burgers, draniki, daily lunch combos, specialty coffee, veranda and rooftop terrace.';

	return {
		'@context': 'https://schema.org',
		'@type': 'CafeOrCoffeeShop',
		'@id': `${site.url}/#cafe`,
		name: cafe.nameLocalized[locale],
		description,
		url: `${site.url}/${locale}`,
		telephone: cafe.phone,
		image: `${site.url}${site.ogImages[locale]}`,
		servesCuisine: ['Belarusian', 'Crepes', 'Burgers', 'Coffee'],
		address: {
			'@type': 'PostalAddress',
			streetAddress:
				locale === 'ru'
					? 'ул. Ленина, 9а'
					: locale === 'be'
						? 'вул. Леніна, 9а'
						: '9a Lenina St',
			addressLocality:
				locale === 'ru' ? 'Волковыск' : locale === 'be' ? 'Ваўкавыск' : 'Volkovysk',
			addressRegion:
				locale === 'ru'
					? 'Гродненская область'
					: locale === 'be'
						? 'Гродзенская вобласць'
						: 'Grodno Region',
			addressCountry: 'BY',
		},
		geo: {
			'@type': 'GeoCoordinates',
			latitude: cafe.coordinates.lat,
			longitude: cafe.coordinates.lng,
		},
		openingHoursSpecification: [
			{
				'@type': 'OpeningHoursSpecification',
				dayOfWeek: [
					'Monday',
					'Tuesday',
					'Wednesday',
					'Thursday',
					'Friday',
					'Saturday',
					'Sunday',
				],
				opens: cafe.hours.opens,
				closes: cafe.hours.closes,
			},
		],
		hasMap: cafe.yandexMaps,
		hasMenu: `${site.url}/${locale}/menu`,
		sameAs: [cafe.instagram],
		currenciesAccepted: 'BYN',
		priceRange: '$',
	};
}
