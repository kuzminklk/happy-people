import styles from './BrandMark.module.css';

export function BrandSeal({size = 38}: {size?: number}) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 64 64"
			fill="none"
			aria-hidden="true"
			className={styles.seal}
		>
			<circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2.5" />
			<path
				d="M40.5 22.5c-2-2.3-5.2-3.5-8.5-3.3-4.6.2-7.8 2.8-7.8 6.4 0 4 3.7 5.5 8.4 6.5 4.8 1.1 8.8 2.5 8.8 7 0 4-3.7 7-9.1 7.1-4 .1-7.5-1.3-9.6-3.9"
				stroke="currentColor"
				strokeWidth="3.4"
				strokeLinecap="round"
			/>
			<path
				d="M11.5 32l2.3-.9.9-2.3.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9z"
				fill="var(--accent)"
			/>
			<path
				d="M46 32l2.3-.9.9-2.3.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9z"
				fill="var(--accent)"
			/>
		</svg>
	);
}

export default function BrandMark({
	title,
	eyebrow,
	tone = 'light',
}: {
	title: string;
	eyebrow: string;
	tone?: 'light' | 'dark';
}) {
	return (
		<span className={`${styles.root} ${tone === 'dark' ? styles.dark : ''}`}>
			<BrandSeal size={36} />
			<span className={styles.words}>
				<span className={styles.eyebrow}>{eyebrow}</span>
				<span className={styles.title}>{title}</span>
			</span>
		</span>
	);
}
