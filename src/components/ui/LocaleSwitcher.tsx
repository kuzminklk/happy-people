'use client';

import {useLocale} from 'next-intl';
import {Link, usePathname} from '@/i18n/navigation';
import {localeNames, locales, type Locale} from '@/i18n/routing';
import styles from './LocaleSwitcher.module.css';

export default function LocaleSwitcher({
	ariaLabel,
	variant = 'light',
}: {
	ariaLabel: string;
	variant?: 'light' | 'dark';
}) {
	const currentLocale = useLocale() as Locale;
	const pathname = usePathname();

	return (
		<nav
			aria-label={ariaLabel}
			className={`${styles.switcher} ${variant === 'dark' ? styles.dark : ''}`}
		>
			{locales.map((loc) => {
				const active = loc === currentLocale;
				return (
					<Link
						key={loc}
						href={pathname}
						locale={loc}
						className={`${styles.item} ${active ? styles.active : ''}`}
						aria-current={active ? 'true' : undefined}
						title={localeNames[loc].native}
					>
						{localeNames[loc].short}
					</Link>
				);
			})}
		</nav>
	);
}
