import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {getGalleryItems} from '@/content';
import {formatDate} from '@/lib/format';
import {pageMetadata} from '@/lib/metadata';
import GalleryGrid from '@/components/sections/GalleryGrid/GalleryGrid';
import styles from './page.module.css';

export async function generateMetadata({
	params,
}: {
	params: Promise<{locale: string}>;
}): Promise<Metadata> {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) return {};
	const t = await getTranslations({locale, namespace: 'seo'});
	return pageMetadata({
		locale,
		path: 'gallery',
		title: t('galleryTitle'),
		description: t('galleryDescription'),
	});
}

export default async function GalleryPage({params}: {params: Promise<{locale: string}>}) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) notFound();
	setRequestLocale(locale);

	const currentLocale = locale as Locale;
	const [t, tA11y] = await Promise.all([
		getTranslations({locale, namespace: 'gallery'}),
		getTranslations({locale, namespace: 'a11y'}),
	]);

	const items = getGalleryItems(currentLocale).map((item) => ({
		...item,
		dateLabel: formatDate(currentLocale, item.date),
	}));

	const filters = {
		all: t('filters.all'),
		food: t('filters.food'),
		burgers: t('filters.burgers'),
		drinks: t('filters.drinks'),
		atmosphere: t('filters.atmosphere'),
	} as const;

	return (
		<div className={`container ${styles.page}`}>
			<header className={styles.header}>
				<p className="kicker">{t('kicker')}</p>
				<h1 className={`display ${styles.title}`}>{t('title')}</h1>
				<p className={styles.lead}>{t('lead')}</p>
			</header>

			<GalleryGrid
				items={items}
				filterLabel={t('filterLabel')}
				filters={filters}
				openPostLabel={t('openInstagramPost')}
				externalLabel={tA11y('externalLink')}
				lightboxLabel={tA11y('lightboxLabel')}
				closeLabel={tA11y('closeLightbox')}
				prevLabel={tA11y('prevPhoto')}
				nextLabel={tA11y('nextPhoto')}
			/>
		</div>
	);
}
