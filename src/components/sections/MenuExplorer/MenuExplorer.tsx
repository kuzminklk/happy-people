'use client';

import {useState} from 'react';
import Image from 'next/image';
import {useSearchParams} from 'next/navigation';
import type {MenuCategoryId, MenuTag} from '@/content/menu';
import styles from './MenuExplorer.module.css';

interface CategoryView {
	id: MenuCategoryId;
	title: string;
	lead: string;
	note?: string;
	image: {
		src: string;
		width: number;
		height: number;
		alt: string;
	};
}

interface ItemView {
	id: string;
	category: MenuCategoryId;
	name: string;
	description: string;
	tags: readonly MenuTag[];
	priceLabel?: string;
	image?: {
		src: string;
		width: number;
		height: number;
		alt: string;
	};
}

export default function MenuExplorer({
	categories,
	items,
	filterLabel,
	allLabel,
	emptyLabel,
	waiterNote,
	tagLabels,
}: {
	categories: readonly CategoryView[];
	items: readonly ItemView[];
	filterLabel: string;
	allLabel: string;
	emptyLabel: string;
	waiterNote: string;
	tagLabels: Record<MenuTag, string>;
}) {
	const searchParams = useSearchParams();
	const paramCat = searchParams.get('category');
	const isValidCategory = (val: string | null): val is MenuCategoryId =>
		Boolean(val && categories.some((cat) => cat.id === val));

	const [selection, setSelection] = useState<{
		param: string | null;
		value: 'all' | MenuCategoryId;
	} | null>(null);

	const active: 'all' | MenuCategoryId =
		selection && selection.param === paramCat
			? selection.value
			: isValidCategory(paramCat)
				? paramCat
				: 'all';

	const setActive = (value: 'all' | MenuCategoryId) => {
		setSelection({param: paramCat, value});
	};

	const visibleCategories =
		active === 'all' ? categories : categories.filter((cat) => cat.id === active);

	return (
		<div>
			<div className={styles.controls}>
				<div role="group" aria-label={filterLabel} className={styles.filters}>
					<button
						type="button"
						className={`${styles.pill} ${active === 'all' ? styles.pillActive : ''}`}
						aria-pressed={active === 'all'}
						onClick={() => setActive('all')}
					>
						{allLabel}
					</button>
					{categories.map((cat) => {
						const pressed = active === cat.id;
						return (
							<button
								key={cat.id}
								type="button"
								className={`${styles.pill} ${pressed ? styles.pillActive : ''}`}
								aria-pressed={pressed}
								onClick={() => setActive(cat.id)}
							>
								{cat.title}
							</button>
						);
					})}
				</div>
				<p className={styles.waiterNote}>{waiterNote}</p>
			</div>

			<div key={active} className={styles.sections}>
				{visibleCategories.map((cat) => {
					const catItems = items.filter((item) => item.category === cat.id);
					return (
						<section key={cat.id} className={styles.category} aria-labelledby={`cat-${cat.id}`}>
							<div className={styles.categoryHeader}>
								<div className={styles.categoryLead}>
									<h2 id={`cat-${cat.id}`} className={`display ${styles.categoryTitle}`}>
										{cat.title}
									</h2>
									<p className={styles.categoryDesc}>{cat.lead}</p>
									{cat.note ? <p className={styles.categoryNote}>{cat.note}</p> : null}
								</div>
								<div className={styles.categoryThumb}>
									<Image
										src={cat.image.src}
										alt={cat.image.alt}
										width={cat.image.width}
										height={cat.image.height}
										sizes="(max-width: 720px) 100vw, 240px"
										className={styles.categoryImage}
									/>
								</div>
							</div>

							{catItems.length === 0 ? (
								<p className={styles.empty}>{emptyLabel}</p>
							) : (
								<div className={styles.itemGrid}>
									{catItems.map((item) => (
										<article key={item.id} className={styles.itemCard}>
											{item.image ? (
												<div className={styles.itemFrame}>
													<Image
														src={item.image.src}
														alt={item.image.alt}
														width={item.image.width}
														height={item.image.height}
														sizes="(max-width: 640px) 100vw, 180px"
														className={styles.itemImage}
													/>
												</div>
											) : null}
											<div className={styles.itemBody}>
												<div className={styles.itemTop}>
													<h3 className={`display ${styles.itemTitle}`}>{item.name}</h3>
													{item.priceLabel ? (
														<span className={`tabular ${styles.price}`}>{item.priceLabel}</span>
													) : null}
												</div>
												<p className={styles.itemDesc}>{item.description}</p>
												{item.tags.length > 0 ? (
													<ul className={styles.tags}>
														{item.tags.map((tag) => (
															<li key={tag} className={styles.tag}>
																{tagLabels[tag]}
															</li>
														))}
													</ul>
												) : null}
											</div>
										</article>
									))}
								</div>
							)}
						</section>
					);
				})}
			</div>
		</div>
	);
}
