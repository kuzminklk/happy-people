import fs from 'node:fs';
import path from 'node:path';
import {describe, expect, it} from 'vitest';
import {locales} from '@/i18n/routing';
import {cafe} from '@/content/cafe';
import {menuCategories, menuItems} from '@/content/menu';
import {galleryItems} from '@/content/gallery';
import {cafeSpaces} from '@/content/spaces';

const publicRoot = path.join(process.cwd(), 'public');

describe('cafe content integrity', () => {
	it('keeps all localized fields populated across ru, be, en', () => {
		for (const locale of locales) {
			expect(cafe.nameLocalized[locale].trim().length).toBeGreaterThan(0);
			expect(cafe.address[locale].trim().length).toBeGreaterThan(0);
			expect(cafe.hours.display[locale].trim().length).toBeGreaterThan(0);
		}
	});

	it('references only existing local images under public/images/', () => {
		const assets = [
			...menuCategories.map((c) => c.image),
			...menuItems.flatMap((m) => (m.image ? [m.image] : [])),
			...galleryItems,
			...cafeSpaces.map((s) => s.image),
		];

		for (const asset of assets) {
			expect(asset.src).toMatch(/^\/images\/[a-z0-9-]+\.jpg$/);
			expect(asset.width).toBeGreaterThan(0);
			expect(asset.height).toBeGreaterThan(0);
			const diskPath = path.join(publicRoot, asset.src.slice(1));
			expect(fs.existsSync(diskPath), `Missing image on disk: ${diskPath}`).toBe(true);
			for (const locale of locales) {
				expect(asset.alt[locale].trim().length).toBeGreaterThan(0);
			}
		}
	});

	it('contains no Instagram CDN hotlinks anywhere in src/content/', () => {
		const contentDir = path.join(process.cwd(), 'src/content');
		for (const file of fs.readdirSync(contentDir)) {
			if (!file.endsWith('.ts')) continue;
			const raw = fs.readFileSync(path.join(contentDir, file), 'utf8');
			expect(raw).not.toMatch(/cdninstagram\.com|fbcdn\.net/i);
		}
	});
});
