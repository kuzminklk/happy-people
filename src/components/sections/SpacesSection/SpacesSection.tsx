import Image from 'next/image';
import {Link} from '@/i18n/navigation';
import {ArrowRight} from '@/components/ui/Icons';
import styles from './SpacesSection.module.css';

interface SpaceItem {
	id: string;
	title: string;
	description: string;
	detail: string;
	image: {
		src: string;
		width: number;
		height: number;
		alt: string;
	};
}

export default function SpacesSection({
	kicker,
	title,
	lead,
	moreLabel,
	spaces,
}: {
	kicker: string;
	title: string;
	lead: string;
	moreLabel: string;
	spaces: readonly SpaceItem[];
}) {
	return (
		<section className="section section--elevated">
			<div className="container">
				<div className={styles.header}>
					<div>
						<p className="kicker">{kicker}</p>
						<h2 className={`display ${styles.title}`}>{title}</h2>
						<p className={styles.lead}>{lead}</p>
					</div>
					<Link href="/about" className="btn btn--secondary">
						<span>{moreLabel}</span>
						<ArrowRight size={17} />
					</Link>
				</div>

				<div className={styles.grid}>
					{spaces.map((space) => (
						<article key={space.id} className={styles.card}>
							<div className={styles.frame}>
								<Image
									src={space.image.src}
									alt={space.image.alt}
									width={space.image.width}
									height={space.image.height}
									sizes="(max-width: 760px) 100vw, 33vw"
									className={`${styles.image} ${space.id === 'veranda-terrace' ? styles.imageTop : ''}`}
								/>
							</div>
							<div className={styles.body}>
								<p className="label">{space.detail}</p>
								<h3 className={`display ${styles.cardTitle}`}>{space.title}</h3>
								<p className={styles.cardText}>{space.description}</p>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
