import Image from 'next/image';
import {Link} from '@/i18n/navigation';
import {ArrowRight, Clock, MapPin, Phone} from '@/components/ui/Icons';
import styles from './HeroSection.module.css';

export default function HeroSection({
	kicker,
	title,
	lead,
	note,
	bookLabel,
	menuLabel,
	phoneHref,
	hoursLabel,
	hoursValue,
	addressLabel,
	addressValue,
	lunchLabel,
	lunchValue,
	imageBadge,
	imageAlt,
}: {
	kicker: string;
	title: string;
	lead: string;
	note: string;
	bookLabel: string;
	menuLabel: string;
	phoneHref: string;
	hoursLabel: string;
	hoursValue: string;
	addressLabel: string;
	addressValue: string;
	lunchLabel: string;
	lunchValue: string;
	imageBadge: string;
	imageAlt: string;
}) {
	return (
		<section className={styles.hero}>
			<div className={`container ${styles.grid}`}>
				<div className={styles.copy}>
					<p className="kicker">{kicker}</p>
					<h1 className={`display ${styles.title}`}>{title}</h1>
					<p className={styles.lead}>{lead}</p>

					<div className={styles.ctas}>
						<a href={phoneHref} className="btn btn--primary">
							<Phone size={17} />
							<span>{bookLabel}</span>
						</a>
						<Link href="/menu" className="btn btn--secondary">
							<span>{menuLabel}</span>
							<ArrowRight size={17} />
						</Link>
					</div>

					<p className={styles.note}>{note}</p>

					<dl className={styles.facts}>
						<div className={styles.fact}>
							<dt className="label">
								<Clock size={14} className={styles.factIcon} />
								<span>{hoursLabel}</span>
							</dt>
							<dd className="tabular">{hoursValue}</dd>
						</div>
						<div className={styles.fact}>
							<dt className="label">
								<MapPin size={14} className={styles.factIcon} />
								<span>{addressLabel}</span>
							</dt>
							<dd>{addressValue}</dd>
						</div>
						<div className={styles.fact}>
							<dt className="label">{lunchLabel}</dt>
							<dd className="tabular">{lunchValue}</dd>
						</div>
					</dl>
				</div>

				<div className={styles.mediaCol}>
					<div className={styles.frame}>
						<Image
							src="/images/cafe-hero-bumble.jpg"
							alt={imageAlt}
							width={1400}
							height={1867}
							priority
							sizes="(max-width: 900px) 100vw, 44vw"
							className={styles.image}
						/>
						<span className={styles.badge}>{imageBadge}</span>
					</div>
				</div>
			</div>
		</section>
	);
}
