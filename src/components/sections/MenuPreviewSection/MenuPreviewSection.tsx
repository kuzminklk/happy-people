import Image from 'next/image';
import {Link} from '@/i18n/navigation';
import {ArrowRight} from '@/components/ui/Icons';
import type {MenuCategoryId} from '@/content/menu';
import styles from './MenuPreviewSection.module.css';

interface PreviewCategory {
	id: MenuCategoryId;
	title: string;
	lead: string;
	image: {
		src: string;
		width: number;
		height: number;
		alt: string;
	};
}

export default function MenuPreviewSection({
	kicker,
	title,
	lead,
	ctaLabel,
	categories,
}: {
	kicker: string;
	title: string;
	lead: string;
	ctaLabel: string;
	categories: readonly PreviewCategory[];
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
					<Link href="/menu" className="btn btn--secondary">
						<span>{ctaLabel}</span>
						<ArrowRight size={17} />
					</Link>
				</div>

				<div className={styles.grid}>
					{categories.map((cat) => (
						<Link
							key={cat.id}
							href={`/menu?category=${cat.id}`}
							className={styles.card}
						>
							<div className={styles.frame}>
								<Image
									src={cat.image.src}
									alt={cat.image.alt}
									width={cat.image.width}
									height={cat.image.height}
									sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
									className={styles.image}
								/>
							</div>
							<div className={styles.body}>
								<h3 className={`display ${styles.cardTitle}`}>{cat.title}</h3>
								<p className={styles.cardLead}>{cat.lead}</p>
							</div>
						</Link>
					))}
				</div>
			</div>
		</section>
	);
}
