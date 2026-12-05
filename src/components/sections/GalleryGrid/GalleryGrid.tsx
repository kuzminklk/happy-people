'use client';

import {useEffect, useRef, useState} from 'react';
import Image from 'next/image';
import type {GalleryCategory} from '@/content/gallery';
import {ArrowUpRight, ChevronLeft, ChevronRight, CloseIcon} from '@/components/ui/Icons';
import styles from './GalleryGrid.module.css';

interface GalleryCard {
	id: string;
	category: GalleryCategory;
	src: string;
	width: number;
	height: number;
	alt: string;
	caption: string;
	postUrl: string;
	dateLabel: string;
}

export default function GalleryGrid({
	items,
	filterLabel,
	filters,
	openPostLabel,
	externalLabel,
	lightboxLabel,
	closeLabel,
	prevLabel,
	nextLabel,
}: {
	items: readonly GalleryCard[];
	filterLabel: string;
	filters: Record<'all' | GalleryCategory, string>;
	openPostLabel: string;
	externalLabel: string;
	lightboxLabel: string;
	closeLabel: string;
	prevLabel: string;
	nextLabel: string;
}) {
	const [activeCategory, setActiveCategory] = useState<'all' | GalleryCategory>('all');
	const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
	const returnFocusRef = useRef<HTMLButtonElement | null>(null);
	const closeBtnRef = useRef<HTMLButtonElement | null>(null);

	const visibleItems =
		activeCategory === 'all' ? items : items.filter((item) => item.category === activeCategory);

	const activeItem = selectedIndex !== null ? visibleItems[selectedIndex] ?? null : null;

	useEffect(() => {
		if (selectedIndex === null) return;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		closeBtnRef.current?.focus();

		const onKey = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setSelectedIndex(null);
				returnFocusRef.current?.focus();
			} else if (event.key === 'ArrowLeft') {
				setSelectedIndex((prev) =>
					prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length,
				);
			} else if (event.key === 'ArrowRight') {
				setSelectedIndex((prev) =>
					prev === null ? null : (prev + 1) % visibleItems.length,
				);
			}
		};

		window.addEventListener('keydown', onKey);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener('keydown', onKey);
		};
	}, [selectedIndex, visibleItems.length]);

	const openAt = (idx: number, trigger: HTMLButtonElement) => {
		returnFocusRef.current = trigger;
		setSelectedIndex(idx);
	};

	const closeLightbox = () => {
		setSelectedIndex(null);
		returnFocusRef.current?.focus();
	};

	const filterOrder: readonly ('all' | GalleryCategory)[] = [
		'all',
		'food',
		'burgers',
		'drinks',
		'atmosphere',
	];

	return (
		<div>
			<div role="group" aria-label={filterLabel} className={styles.filters}>
				{filterOrder.map((key) => {
					const pressed = activeCategory === key;
					return (
						<button
							key={key}
							type="button"
							aria-pressed={pressed}
							className={`${styles.pill} ${pressed ? styles.pillActive : ''}`}
							onClick={() => {
								setActiveCategory(key);
								setSelectedIndex(null);
							}}
						>
							{filters[key]}
						</button>
					);
				})}
			</div>

			<div className={styles.grid}>
				{visibleItems.map((item, idx) => (
					<figure key={item.id} className={styles.card}>
						<button
							type="button"
							className={styles.trigger}
							onClick={(event) => openAt(idx, event.currentTarget)}
							aria-label={item.caption}
						>
							<div className={styles.frame}>
								<Image
									src={item.src}
									alt={item.alt}
									width={item.width}
									height={item.height}
									sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
									className={`${styles.image} ${item.id === 'team-exterior' ? styles.imageTop : ''}`}
								/>
							</div>
						</button>
						<figcaption className={styles.caption}>{item.caption}</figcaption>
					</figure>
				))}
			</div>

			{activeItem ? (
				<div
					role="dialog"
					aria-modal="true"
					aria-label={lightboxLabel}
					className={styles.backdrop}
					onClick={(event) => {
						if (event.target === event.currentTarget) closeLightbox();
					}}
				>
					<div className={styles.modal}>
						<div className={styles.modalBar}>
							<span className="label">{activeItem.dateLabel}</span>
							<button
								ref={closeBtnRef}
								type="button"
								className={styles.iconBtn}
								aria-label={closeLabel}
								onClick={closeLightbox}
							>
								<CloseIcon size={22} />
							</button>
						</div>

						<div className={styles.stage}>
							{visibleItems.length > 1 ? (
								<button
									type="button"
									className={`${styles.navBtn} ${styles.prevBtn}`}
									aria-label={prevLabel}
									onClick={() =>
										setSelectedIndex(
											(selectedIndex! - 1 + visibleItems.length) % visibleItems.length,
										)
									}
								>
									<ChevronLeft size={24} />
								</button>
							) : null}

							<div className={styles.stageFrame}>
								<Image
									src={activeItem.src}
									alt={activeItem.alt}
									width={activeItem.width}
									height={activeItem.height}
									sizes="(max-width: 900px) 92vw, 760px"
									className={styles.stageImage}
								/>
							</div>

							{visibleItems.length > 1 ? (
								<button
									type="button"
									className={`${styles.navBtn} ${styles.nextBtn}`}
									aria-label={nextLabel}
									onClick={() => setSelectedIndex((selectedIndex! + 1) % visibleItems.length)}
								>
									<ChevronRight size={24} />
								</button>
							) : null}
						</div>

						<div className={styles.modalFooter}>
							<p className={styles.modalCaption}>{activeItem.caption}</p>
							<a
								href={activeItem.postUrl}
								target="_blank"
								rel="noopener noreferrer"
								className={`link-underline ${styles.postLink}`}
							>
								<span>{openPostLabel}</span>
								<ArrowUpRight size={16} />
								<span className="visually-hidden"> ({externalLabel})</span>
							</a>
						</div>
					</div>
				</div>
			) : null}
		</div>
	);
}
