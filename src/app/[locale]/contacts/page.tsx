import type {Metadata} from 'next';
import Image from 'next/image';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {getCafeInfo} from '@/content';
import {pageMetadata} from '@/lib/metadata';
import {ArrowUpRight, Clock, Instagram, MapPin, Phone} from '@/components/ui/Icons';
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
		path: 'contacts',
		title: t('contactsTitle'),
		description: t('contactsDescription'),
	});
}

export default async function ContactsPage({params}: {params: Promise<{locale: string}>}) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) notFound();
	setRequestLocale(locale);

	const currentLocale = locale as Locale;
	const [tContacts, tCommon, tA11y] = await Promise.all([
		getTranslations({locale, namespace: 'contacts'}),
		getTranslations({locale, namespace: 'common'}),
		getTranslations({locale, namespace: 'a11y'}),
	]);

	const info = getCafeInfo(currentLocale);

	return (
		<div className={`container ${styles.page}`}>
			<header className={styles.header}>
				<p className="kicker">{tContacts('kicker')}</p>
				<h1 className={`display ${styles.title}`}>{tContacts('title')}</h1>
				<p className={styles.lead}>{tContacts('lead')}</p>
			</header>

			<div className={styles.layout}>
				<div className={styles.cards}>
					<article className={styles.card}>
						<p className="label">
							<Phone size={14} className={styles.icon} />
							<span>{tContacts('cardBookingTitle')}</span>
						</p>
						<a href={info.phoneHref} className={`display tabular ${styles.bigLink}`}>
							{info.phone}
						</a>
						<p className={styles.note}>{tContacts('cardBookingNote')}</p>
						<div className={styles.cardAction}>
							<a href={info.phoneHref} className="btn btn--primary">
								<Phone size={17} />
								<span>{tCommon('call')}</span>
							</a>
						</div>
					</article>

					<article className={styles.card}>
						<p className="label">
							<Clock size={14} className={styles.icon} />
							<span>{tContacts('cardHoursTitle')}</span>
						</p>
						<p className={`display tabular ${styles.bigText}`}>{info.hoursDisplay}</p>
						<p className={styles.note}>{tContacts('cardHoursNote')}</p>
					</article>

					<article className={styles.card}>
						<p className="label">
							<MapPin size={14} className={styles.icon} />
							<span>{tContacts('cardAddressTitle')}</span>
						</p>
						<address className={`display ${styles.bigText}`}>{info.addressFull}</address>
						<p className={styles.note}>{tContacts('cardAddressNote')}</p>
						<p className={`tabular ${styles.coords}`}>
							{tContacts('mapCoordsLabel')}: {info.coordinates.label}
						</p>
						<div className={styles.mapLinks}>
							<a
								href={info.yandexMaps}
								target="_blank"
								rel="noopener noreferrer"
								className="btn btn--secondary"
							>
								<span>{tCommon('openYandexMaps')}</span>
								<ArrowUpRight size={16} />
								<span className="visually-hidden"> ({tA11y('externalLink')})</span>
							</a>
							<a
								href={info.googleMaps}
								target="_blank"
								rel="noopener noreferrer"
								className="btn btn--secondary"
							>
								<span>{tCommon('openGoogleMaps')}</span>
								<ArrowUpRight size={16} />
								<span className="visually-hidden"> ({tA11y('externalLink')})</span>
							</a>
						</div>
					</article>

					<article className={styles.card}>
						<p className="label">
							<Instagram size={14} className={styles.icon} />
							<span>{tContacts('cardSocialTitle')}</span>
						</p>
						<a
							href={info.instagram}
							target="_blank"
							rel="noopener noreferrer"
							className={`display ${styles.bigLink}`}
						>
							{info.instagramHandle}
							<span className="visually-hidden"> ({tA11y('externalLink')})</span>
						</a>
						<p className={styles.note}>{tContacts('cardSocialNote')}</p>
					</article>
				</div>

				<aside className={styles.photoCol}>
					<div className={styles.photoFrame}>
						<Image
							src="/images/cafe-hero-bumble.jpg"
							alt={info.name}
							width={1400}
							height={1867}
							sizes="(max-width: 920px) 100vw, 40vw"
							className={styles.photo}
						/>
					</div>
				</aside>
			</div>
		</div>
	);
}
