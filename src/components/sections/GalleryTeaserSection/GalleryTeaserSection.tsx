import Image from 'next/image';
import {Link} from '@/i18n/navigation';
import {ArrowRight, Instagram} from '@/components/ui/Icons';
import styles from './GalleryTeaserSection.module.css';

interface TeaserItem {
	id: string;
	src: string;
	width: number;
	height: number;
	alt: string;
	caption: string;
}

export default function GalleryTeaserSection({
	kicker,
	title,
	lead,
	galleryLabel,
	instagramLabel,
	instagramUrl,
	externalLabel,
	items,
}: {
	kicker: string;
	title: string;
	lead: string;
	galleryLabel: string;
	instagramLabel: string;
	instagramUrl: string;
	externalLabel: string;
	items: readonly TeaserItem[];
}) {
	return (
		<section className="section">
			<div className="container">
				<div className={styles.header}>
					<div>
						<p className="kicker">{kicker}</p>
						<h2 className={`display ${styles.title}`}>{title}</h2>
						<p className={styles.lead}>{lead}</p>
					</div>
					<div className={styles.actions}>
						<Link href="/gallery" className="btn btn--secondary">
							<span>{galleryLabel}</span>
							<ArrowRight size={17} />
						</Link>
						<a
							href={instagramUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="btn btn--secondary"
						>
							<Instagram size={17} />
							<span>{instagramLabel}</span>
							<span className="visually-hidden"> ({externalLabel})</span>
						</a>
					</div>
				</div>

				<div className={styles.grid}>
					{items.map((item) => (
						<Link key={item.id} href="/gallery" className={styles.tile}>
							<Image
								src={item.src}
								alt={item.alt}
								width={item.width}
								height={item.height}
								sizes="(max-width: 640px) 50vw, 33vw"
								className={styles.image}
							/>
						</Link>
					))}
				</div>
			</div>
		</section>
	);
}
