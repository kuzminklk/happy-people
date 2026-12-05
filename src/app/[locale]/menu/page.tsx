import {Suspense} from 'react';
import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {getMenuCategories, getMenuItems} from '@/content';
import {formatByn} from '@/lib/format';
import {pageMetadata} from '@/lib/metadata';
import MenuExplorer from '@/components/sections/MenuExplorer/MenuExplorer';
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
		path: 'menu',
		title: t('menuTitle'),
		description: t('menuDescription'),
	});
}

export default async function MenuPage({params}: {params: Promise<{locale: string}>}) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) notFound();
	setRequestLocale(locale);

	const currentLocale = locale as Locale;
	const t = await getTranslations({locale, namespace: 'menu'});

	const categories = getMenuCategories(currentLocale);
	const items = getMenuItems(currentLocale).map((item) => ({
		...item,
		priceLabel:
			typeof item.priceByn === 'number' ? formatByn(currentLocale, item.priceByn) : undefined,
	}));

	const tagLabels = {
		signature: t('tags.signature'),
		savoury: t('tags.savoury'),
		sweet: t('tags.sweet'),
		seasonal: t('tags.seasonal'),
		takeaway: t('tags.takeaway'),
	} as const;

	return (
		<div className={`container ${styles.page}`}>
			<header className={styles.header}>
				<p className="kicker">{t('kicker')}</p>
				<h1 className={`display ${styles.title}`}>{t('title')}</h1>
				<p className={styles.lead}>{t('lead')}</p>
			</header>

			<Suspense fallback={null}>
				<MenuExplorer
					categories={categories}
					items={items}
					filterLabel={t('filterLabel')}
					allLabel={t('allCategories')}
					emptyLabel={t('empty')}
					waiterNote={t('waiterNote')}
					tagLabels={tagLabels}
				/>
			</Suspense>
		</div>
	);
}
