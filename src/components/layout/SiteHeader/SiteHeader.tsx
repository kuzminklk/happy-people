import {getLocale, getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {getCafeInfo} from '@/content';
import BrandMark from '@/components/ui/BrandMark';
import LocaleSwitcher from '@/components/ui/LocaleSwitcher';
import ThemeSwitcher from '@/components/theme/ThemeSwitcher';
import {Phone} from '@/components/ui/Icons';
import MobileNav from './MobileNav';
import styles from './SiteHeader.module.css';

export default async function SiteHeader() {
	const [tNav, tCommon, tA11y, locale] = await Promise.all([
		getTranslations('nav'),
		getTranslations('common'),
		getTranslations('a11y'),
		getLocale(),
	]);

	const currentLocale = locale as Locale;
	const info = getCafeInfo(currentLocale);

	const navItems = [
		{href: '/', label: tNav('home')},
		{href: '/menu', label: tNav('menu')},
		{href: '/gallery', label: tNav('gallery')},
		{href: '/about', label: tNav('about')},
		{href: '/contacts', label: tNav('contacts')},
	] as const;

	return (
		<header className={styles.header}>
			<div className={`container ${styles.inner}`}>
				<Link href="/" className={styles.brand} aria-label={info.name}>
					<BrandMark title={info.brandTitle} eyebrow={info.brandEyebrow} />
				</Link>

				<nav className={styles.nav} aria-label={tA11y('primaryNav')}>
					<ul className={styles.navList}>
						{navItems.map((item) => (
							<li key={item.href}>
								<Link href={item.href} className={`link-underline ${styles.navLink}`}>
									{item.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<div className={styles.actions}>
					<ThemeSwitcher
						toDarkLabel={tA11y('themeSwitchToDark')}
						toLightLabel={tA11y('themeSwitchToLight')}
					/>
					<div className={styles.desktopOnly}>
						<LocaleSwitcher ariaLabel={tA11y('languageSwitch')} />
						<a
							href={info.phoneHref}
							className={`btn btn--primary ${styles.bookBtn}`}
							aria-label={tCommon('phoneAria')}
						>
							<Phone size={16} />
							<span>{tCommon('bookTable')}</span>
						</a>
					</div>
					<MobileNav
						items={navItems}
						openLabel={tA11y('openMenu')}
						closeLabel={tA11y('closeMenu')}
						navLabel={tA11y('primaryNav')}
						languageLabel={tA11y('languageSwitch')}
						bookLabel={tCommon('bookTable')}
						phoneAriaLabel={tCommon('phoneAria')}
						phoneHref={info.phoneHref}
						phoneDisplay={info.phone}
						hoursDisplay={info.hoursDisplay}
						addressDisplay={info.addressShort}
					/>
				</div>
			</div>
		</header>
	);
}
