import type {Locale} from '@/i18n/routing';
import {cafe} from './cafe';
import {menuCategories, menuItems, type MenuCategoryId} from './menu';
import {galleryItems, type GalleryCategory} from './gallery';
import {cafeSpaces} from './spaces';

export function getCafeInfo(locale: Locale) {
	return {
		...cafe,
		name: cafe.nameLocalized[locale],
		brandTitle: cafe.brandTitle[locale],
		brandEyebrow: cafe.brandEyebrow[locale],
		hoursDisplay: cafe.hours.display[locale],
		lunchHoursDisplay: cafe.lunchCombo.displayHours[locale],
		addressShort: cafe.address[locale],
		addressFull: cafe.addressFull[locale],
	};
}

export function getMenuCategories(locale: Locale) {
	return menuCategories.map((cat) => ({
		id: cat.id,
		title: cat.title[locale],
		lead: cat.lead[locale],
		note: cat.note?.[locale],
		image: {
			src: cat.image.src,
			width: cat.image.width,
			height: cat.image.height,
			alt: cat.image.alt[locale],
		},
	}));
}

export function getMenuItems(locale: Locale, category?: MenuCategoryId) {
	const filtered = category ? menuItems.filter((item) => item.category === category) : menuItems;
	return filtered.map((item) => ({
		id: item.id,
		category: item.category,
		name: item.name[locale],
		description: item.description[locale],
		tags: item.tags,
		priceByn: item.priceByn,
		image: item.image
			? {
					src: item.image.src,
					width: item.image.width,
					height: item.image.height,
					alt: item.image.alt[locale],
				}
			: undefined,
	}));
}

export function getGalleryItems(locale: Locale, category?: GalleryCategory) {
	const filtered = category
		? galleryItems.filter((item) => item.category === category)
		: galleryItems;
	return filtered.map((item) => ({
		id: item.id,
		category: item.category,
		src: item.src,
		width: item.width,
		height: item.height,
		alt: item.alt[locale],
		caption: item.caption[locale],
		postUrl: item.postUrl,
		date: item.date,
	}));
}

export function getCafeSpaces(locale: Locale) {
	return cafeSpaces.map((space) => ({
		id: space.id,
		title: space.title[locale],
		description: space.description[locale],
		detail: space.detail[locale],
		image: {
			src: space.image.src,
			width: space.image.width,
			height: space.image.height,
			alt: space.image.alt[locale],
		},
	}));
}
