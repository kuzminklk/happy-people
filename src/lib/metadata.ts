import type {Metadata} from 'next';
import {routing, type Locale} from '@/i18n/routing';
import {site} from './site';

/**
 * Builds complete per-page metadata: localized title/description, canonical URL,
 * `hreflang` alternates (all locales plus `x-default`), Open Graph URL and the
 * shared social card image.
 */
export function pageMetadata({
	locale,
	path,
	title,
	description,
}: {
	locale: Locale;
	path: string;
	title: string;
	description: string;
}): Metadata {
	const suffix = path ? `/${path}` : '';
	const url = `/${locale}${suffix}`;
	const languages = Object.fromEntries([
		...routing.locales.map((item) => [item, `/${item}${suffix}`]),
		['x-default', `/${routing.defaultLocale}${suffix}`],
	]);

	return {
		title,
		description,
		alternates: {canonical: url, languages},
		openGraph: {
			url,
			title,
			description,
			images: [
				{
					url: site.ogImages[locale],
					width: site.ogImageWidth,
					height: site.ogImageHeight,
					alt: title,
				},
			],
		},
	};
}
