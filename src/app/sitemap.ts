import type {MetadataRoute} from 'next';
import {locales} from '@/i18n/routing';
import {site} from '@/lib/site';

const routes = ['', '/menu', '/gallery', '/about', '/contacts'];

export default function sitemap(): MetadataRoute.Sitemap {
	return locales.flatMap((locale) =>
		routes.map((route) => ({
			url: `${site.url}/${locale}${route}`,
			lastModified: new Date(),
			changeFrequency:
				route === '' || route === '/menu' ? ('weekly' as const) : ('monthly' as const),
			priority: route === '' ? 1 : 0.75,
		})),
	);
}
