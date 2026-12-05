import type {Metadata} from 'next';
import Image from 'next/image';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {Link} from '@/i18n/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {getCafeInfo, getCafeSpaces} from '@/content';
import {pageMetadata} from '@/lib/metadata';
import {ArrowRight, Phone} from '@/components/ui/Icons';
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
		path: 'about',
		title: t('aboutTitle'),
		description: t('aboutDescription'),
	});
}

export default async function AboutPage({params}: {params: Promise<{locale: string}>}) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) notFound();
	setRequestLocale(locale);

	const currentLocale = locale as Locale;
	const [tAbout, tCommon] = await Promise.all([
		getTranslations({locale, namespace: 'about'}),
		getTranslations({locale, namespace: 'common'}),
	]);

	const info = getCafeInfo(currentLocale);
	const spaces = getCafeSpaces(currentLocale);

	const highlights = [
		{title: tAbout('highlights.h1Title'), text: tAbout('highlights.h1Text')},
		{title: tAbout('highlights.h2Title'), text: tAbout('highlights.h2Text')},
		{title: tAbout('highlights.h3Title'), text: tAbout('highlights.h3Text')},
		{title: tAbout('highlights.h4Title'), text: tAbout('highlights.h4Text')},
	];

	return (
		<div className={styles.page}>
			<section className={`container ${styles.hero}`}>
				<p className="kicker">{tAbout('kicker')}</p>
				<h1 className={`display ${styles.title}`}>{tAbout('title')}</h1>
				<p className={styles.lead}>{tAbout('lead')}</p>

				<figure className={styles.teamFigure}>
					<div className={styles.teamFrame}>
						<Image
							src="/images/cafe-team-exterior.jpg"
							alt={tAbout('teamCaption')}
							width={1600}
							height={899}
							priority
							sizes="(max-width: 900px) 100vw, 1200px"
							className={styles.teamImage}
						/>
					</div>
					<figcaption className={styles.caption}>{tAbout('teamCaption')}</figcaption>
				</figure>
			</section>

			<section className="section section--elevated">
				<div className={`container ${styles.storyGrid}`}>
					<div className={styles.storyCopy}>
						<p className="kicker">{tAbout('storyKicker')}</p>
						<h2 className={`display ${styles.subTitle}`}>{tAbout('storyTitle')}</h2>
						<p className={styles.bodyText}>{tAbout('storyP1')}</p>
						<p className={styles.bodyText}>{tAbout('storyP2')}</p>
						<div className={styles.ctas}>
							<Link href="/menu" className="btn btn--primary">
								<span>{tCommon('openMenu')}</span>
								<ArrowRight size={17} />
							</Link>
							<a href={info.phoneHref} className="btn btn--secondary">
								<Phone size={17} />
								<span>{tCommon('bookTable')}</span>
							</a>
						</div>
					</div>

					<div className={styles.storyFrame}>
						<Image
							src="/images/anniversary-cake.jpg"
							alt={info.name}
							width={1200}
							height={1600}
							sizes="(max-width: 900px) 100vw, 38vw"
							className={styles.storyImage}
						/>
					</div>
				</div>
			</section>

			<section className="section">
				<div className="container">
					<p className="kicker">{tAbout('highlightsKicker')}</p>
					<h2 className={`display ${styles.subTitle}`}>{tAbout('highlightsTitle')}</h2>

					<div className={styles.highlightsGrid}>
						{highlights.map((item) => (
							<article key={item.title} className={styles.highlightCard}>
								<h3 className={`display ${styles.cardTitle}`}>{item.title}</h3>
								<p className={styles.cardText}>{item.text}</p>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="section section--forest">
				<div className="container">
					<div className={styles.spacesGrid}>
						{spaces.map((space) => (
							<article key={space.id} className={styles.spaceCard}>
								<div className={styles.spaceFrame}>
									<Image
										src={space.image.src}
										alt={space.image.alt}
										width={space.image.width}
										height={space.image.height}
										sizes="(max-width: 820px) 100vw, 33vw"
										className={styles.spaceImage}
									/>
								</div>
								<div className={styles.spaceBody}>
									<p className="label">{space.detail}</p>
									<h3 className={`display ${styles.spaceTitle}`}>{space.title}</h3>
									<p className={styles.spaceText}>{space.description}</p>
								</div>
							</article>
						))}
					</div>
				</div>
			</section>
		</div>
	);
}
