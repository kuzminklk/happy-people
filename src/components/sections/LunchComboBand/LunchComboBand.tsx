import Image from 'next/image';
import {Link} from '@/i18n/navigation';
import {ArrowRight} from '@/components/ui/Icons';
import styles from './LunchComboBand.module.css';

export default function LunchComboBand({
	kicker,
	title,
	text,
	scheduleLabel,
	scheduleValue,
	contentsLabel,
	contentsValue,
	formatLabel,
	formatValue,
	ctaLabel,
	priceText,
	imageAlt,
}: {
	kicker: string;
	title: string;
	text: string;
	scheduleLabel: string;
	scheduleValue: string;
	contentsLabel: string;
	contentsValue: string;
	formatLabel: string;
	formatValue: string;
	ctaLabel: string;
	priceText: string;
	imageAlt: string;
}) {
	return (
		<section className={`section section--forest ${styles.band}`}>
			<div className={`container ${styles.grid}`}>
				<div className={styles.media}>
					<div className={styles.frame}>
						<Image
							src="/images/lunch-combo.jpg"
							alt={imageAlt}
							width={1200}
							height={1600}
							sizes="(max-width: 900px) 100vw, 40vw"
							className={styles.image}
						/>
						<span className={`tabular ${styles.priceTag}`}>{priceText}</span>
					</div>
				</div>

				<div className={styles.copy}>
					<p className="kicker">{kicker}</p>
					<h2 className={`display ${styles.title}`}>{title}</h2>
					<p className={styles.text}>{text}</p>

					<dl className={styles.specs}>
						<div className={styles.spec}>
							<dt className="label">{scheduleLabel}</dt>
							<dd className="tabular">{scheduleValue}</dd>
						</div>
						<div className={styles.spec}>
							<dt className="label">{contentsLabel}</dt>
							<dd>{contentsValue}</dd>
						</div>
						<div className={styles.spec}>
							<dt className="label">{formatLabel}</dt>
							<dd>{formatValue}</dd>
						</div>
					</dl>

					<div className={styles.actions}>
						<Link href="/menu?category=lunch-combo" className="btn btn--primary">
							<span>{ctaLabel}</span>
							<ArrowRight size={17} />
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
