import {Link} from '@/i18n/navigation';
import {ArrowUpRight, Clock, MapPin, Phone} from '@/components/ui/Icons';
import styles from './VisitBand.module.css';

export default function VisitBand({
	kicker,
	title,
	text,
	bookLabel,
	phoneHref,
	phoneDisplay,
	hoursLabel,
	hoursValue,
	addressLabel,
	addressValue,
	mapsLabel,
	yandexMapsUrl,
	contactsLabel,
	externalLabel,
}: {
	kicker: string;
	title: string;
	text: string;
	bookLabel: string;
	phoneHref: string;
	phoneDisplay: string;
	hoursLabel: string;
	hoursValue: string;
	addressLabel: string;
	addressValue: string;
	mapsLabel: string;
	yandexMapsUrl: string;
	contactsLabel: string;
	externalLabel: string;
}) {
	return (
		<section className={`section section--forest ${styles.band}`}>
			<div className={`container ${styles.grid}`}>
				<div className={styles.copy}>
					<p className="kicker">{kicker}</p>
					<h2 className={`display ${styles.title}`}>{title}</h2>
					<p className={styles.text}>{text}</p>
					<div className={styles.actions}>
						<a href={phoneHref} className="btn btn--primary">
							<Phone size={17} />
							<span>
								{bookLabel} · {phoneDisplay}
							</span>
						</a>
						<a
							href={yandexMapsUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="btn btn--secondary"
						>
							<MapPin size={17} />
							<span>{mapsLabel}</span>
							<ArrowUpRight size={15} />
							<span className="visually-hidden"> ({externalLabel})</span>
						</a>
					</div>
				</div>

				<div className={styles.card}>
					<dl className={styles.list}>
						<div className={styles.row}>
							<dt className="label">
								<Clock size={14} />
								<span>{hoursLabel}</span>
							</dt>
							<dd className="tabular">{hoursValue}</dd>
						</div>
						<div className={styles.row}>
							<dt className="label">
								<MapPin size={14} />
								<span>{addressLabel}</span>
							</dt>
							<dd>
								<address>{addressValue}</address>
							</dd>
						</div>
					</dl>
					<Link href="/contacts" className={`link-underline ${styles.contactsLink}`}>
						{contactsLabel}
					</Link>
				</div>
			</div>
		</section>
	);
}
