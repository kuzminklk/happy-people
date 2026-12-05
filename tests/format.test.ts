import {describe, expect, it} from 'vitest';
import {formatByn, formatDate} from '@/lib/format';
import {buildCafeJsonLd} from '@/lib/jsonld';
import {pageMetadata} from '@/lib/metadata';

describe('formatters and SEO helpers', () => {
	it('formats BYN amounts and dates per locale', () => {
		expect(formatByn('ru', 13)).toMatch(/13/);
		expect(formatByn('be', 13)).toMatch(/13/);
		expect(formatByn('en', 13)).toMatch(/13/);
		expect(formatDate('en', '2025-09-26')).toContain('2025');
	});

	it('builds valid CafeOrCoffeeShop JSON-LD with verified facts', () => {
		const ld = buildCafeJsonLd('ru');
		expect(ld['@type']).toBe('CafeOrCoffeeShop');
		expect(ld.telephone).toBe('+375 29 582-34-85');
		expect(ld.openingHoursSpecification[0].opens).toBe('10:00');
		expect(ld.openingHoursSpecification[0].closes).toBe('22:00');
		expect(ld.geo.latitude).toBeCloseTo(53.162415);
	});

	it('builds canonical and hreflang alternates for all locales', () => {
		const meta = pageMetadata({
			locale: 'be',
			path: 'menu',
			title: 'Меню',
			description: 'Апісанне',
		});
		expect(meta.alternates?.canonical).toBe('/be/menu');
		expect(meta.alternates?.languages).toMatchObject({
			ru: '/ru/menu',
			be: '/be/menu',
			en: '/en/menu',
			'x-default': '/ru/menu',
		});
	});
});
