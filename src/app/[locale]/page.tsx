import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {getCafeInfo, getCafeSpaces, getGalleryItems, getMenuCategories} from '@/content';
import {formatByn} from '@/lib/format';
import {pageMetadata} from '@/lib/metadata';
import HeroSection from '@/components/sections/HeroSection/HeroSection';
import LunchComboBand from '@/components/sections/LunchComboBand/LunchComboBand';
import MenuPreviewSection from '@/components/sections/MenuPreviewSection/MenuPreviewSection';
import SpacesSection from '@/components/sections/SpacesSection/SpacesSection';
import GalleryTeaserSection from '@/components/sections/GalleryTeaserSection/GalleryTeaserSection';
import VisitBand from '@/components/sections/VisitBand/VisitBand';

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
		path: '',
		title: t('homeTitle'),
		description: t('homeDescription'),
	});
}

export default async function HomePage({params}: {params: Promise<{locale: string}>}) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) notFound();
	setRequestLocale(locale);

	const currentLocale = locale as Locale;
	const [tHome, tCommon, tA11y] = await Promise.all([
		getTranslations({locale, namespace: 'home'}),
		getTranslations({locale, namespace: 'common'}),
		getTranslations({locale, namespace: 'a11y'}),
	]);

	const info = getCafeInfo(currentLocale);
	const allCategories = getMenuCategories(currentLocale);
	const previewCategories = allCategories.filter((cat) =>
		['crepes', 'ufo-burgers', 'kitchen', 'drinks'].includes(cat.id),
	);
	const lunchCategory = allCategories.find((cat) => cat.id === 'lunch-combo');
	const spaces = getCafeSpaces(currentLocale);
	const galleryTeaser = getGalleryItems(currentLocale).slice(0, 6);
	const priceText = formatByn(currentLocale, info.lunchCombo.priceByn);

	return (
		<>
			<HeroSection
				kicker={tHome('heroKicker')}
				title={tHome('heroTitle')}
				lead={tHome('heroLead')}
				note={tHome('heroNote')}
				bookLabel={tCommon('bookTable')}
				menuLabel={tCommon('openMenu')}
				phoneHref={info.phoneHref}
				hoursLabel={tCommon('hoursLabel')}
				hoursValue={info.hoursDisplay}
				addressLabel={tCommon('addressLabel')}
				addressValue={info.addressShort}
				lunchLabel={tCommon('lunchLabel')}
				lunchValue={`${info.lunchCombo.opens}–${info.lunchCombo.closes} · ${priceText}`}
				imageBadge={tHome('heroImageBadge')}
				imageAlt={allCategories.find((c) => c.id === 'drinks')?.image.alt ?? info.name}
			/>

			<LunchComboBand
				kicker={tHome('lunchKicker')}
				title={tHome('lunchTitle')}
				text={tHome('lunchText')}
				scheduleLabel={tHome('lunchScheduleLabel')}
				scheduleValue={info.lunchHoursDisplay}
				contentsLabel={tHome('lunchContentsLabel')}
				contentsValue={tHome('lunchContentsValue')}
				formatLabel={tHome('lunchFormatLabel')}
				formatValue={tCommon('dineInOrTakeaway')}
				ctaLabel={tCommon('openMenu')}
				priceText={priceText}
				imageAlt={lunchCategory?.image.alt ?? info.name}
			/>

			<MenuPreviewSection
				kicker={tHome('menuKicker')}
				title={tHome('menuTitle')}
				lead={tHome('menuLead')}
				ctaLabel={tCommon('openMenu')}
				categories={previewCategories}
			/>

			<SpacesSection
				kicker={tHome('spacesKicker')}
				title={tHome('spacesTitle')}
				lead={tHome('spacesLead')}
				moreLabel={tCommon('readMore')}
				spaces={spaces}
			/>

			<GalleryTeaserSection
				kicker={tHome('galleryKicker')}
				title={tHome('galleryTitle')}
				lead={tHome('galleryLead')}
				galleryLabel={tCommon('openGallery')}
				instagramLabel={info.instagramHandle}
				instagramUrl={info.instagram}
				externalLabel={tA11y('externalLink')}
				items={galleryTeaser}
			/>

			<VisitBand
				kicker={tHome('visitKicker')}
				title={tHome('visitTitle')}
				text={tHome('visitText')}
				bookLabel={tCommon('bookTable')}
				phoneAriaLabel={tCommon('phoneAria')}
				phoneLabel={tCommon('phoneLabel')}
				phoneHref={info.phoneHref}
				phoneDisplay={info.phone}
				hoursLabel={tCommon('hoursLabel')}
				hoursValue={info.hoursDisplay}
				addressLabel={tCommon('addressLabel')}
				addressValue={info.addressFull}
				mapsLabel={tCommon('openYandexMaps')}
				yandexMapsUrl={info.yandexMaps}
				contactsLabel={tCommon('openContacts')}
				externalLabel={tA11y('externalLink')}
			/>
		</>
	);
}
