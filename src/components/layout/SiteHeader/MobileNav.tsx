'use client';

import type {CSSProperties} from 'react';
import {useEffect, useRef, useState, useSyncExternalStore} from 'react';
import {createPortal} from 'react-dom';
import {Link, usePathname} from '@/i18n/navigation';
import LocaleSwitcher from '@/components/ui/LocaleSwitcher';
import {CloseIcon, MenuIcon, Phone} from '@/components/ui/Icons';
import styles from './MobileNav.module.css';

interface NavItem {
	readonly href: string;
	readonly label: string;
}

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function MobileNav({
	items,
	openLabel,
	closeLabel,
	navLabel,
	languageLabel,
	bookLabel,
	phoneAriaLabel,
	phoneHref,
	phoneDisplay,
	hoursDisplay,
	addressDisplay,
}: {
	items: readonly NavItem[];
	openLabel: string;
	closeLabel: string;
	navLabel: string;
	languageLabel: string;
	bookLabel: string;
	phoneAriaLabel: string;
	phoneHref: string;
	phoneDisplay: string;
	hoursDisplay: string;
	addressDisplay: string;
}) {
	const pathname = usePathname();
	const isClient = useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);
	const [openForPath, setOpenForPath] = useState<string | null>(null);
	const open = openForPath === pathname;
	const triggerRef = useRef<HTMLButtonElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const navigatingRef = useRef(false);

	useEffect(() => {
		if (!open) return;

		navigatingRef.current = false;
		const scrollY = window.scrollY;
		const html = document.documentElement;
		const body = document.body;

		const prevHtmlOverflow = html.style.overflow;
		const prevHtmlOverscroll = html.style.overscrollBehavior;
		const prevBodyOverflow = body.style.overflow;
		const prevBodyPosition = body.style.position;
		const prevBodyTop = body.style.top;
		const prevBodyLeft = body.style.left;
		const prevBodyRight = body.style.right;
		const prevBodyWidth = body.style.width;
		const prevBodyOverscroll = body.style.overscrollBehavior;

		html.style.overflow = 'hidden';
		html.style.overscrollBehavior = 'none';
		body.style.overflow = 'hidden';
		body.style.position = 'fixed';
		body.style.top = `-${scrollY}px`;
		body.style.left = '0';
		body.style.right = '0';
		body.style.width = '100%';
		body.style.overscrollBehavior = 'none';

		const focusTimer = window.setTimeout(() => {
			closeRef.current?.focus();
		}, 40);

		const onKey = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setOpenForPath(null);
				triggerRef.current?.focus();
			}
		};
		window.addEventListener('keydown', onKey);

		return () => {
			window.clearTimeout(focusTimer);
			window.removeEventListener('keydown', onKey);

			html.style.overflow = prevHtmlOverflow;
			html.style.overscrollBehavior = prevHtmlOverscroll;
			body.style.overflow = prevBodyOverflow;
			body.style.position = prevBodyPosition;
			body.style.top = prevBodyTop;
			body.style.left = prevBodyLeft;
			body.style.right = prevBodyRight;
			body.style.width = prevBodyWidth;
			body.style.overscrollBehavior = prevBodyOverscroll;

			if (!navigatingRef.current) {
				const prevScrollBehavior = html.style.scrollBehavior;
				html.style.scrollBehavior = 'auto';
				window.scrollTo(0, scrollY);
				html.style.scrollBehavior = prevScrollBehavior;
			}
			navigatingRef.current = false;
		};
	}, [open]);

	const handleClose = () => {
		setOpenForPath(null);
		triggerRef.current?.focus();
	};

	const handleNavigate = (href: string) => {
		if (href !== pathname) {
			navigatingRef.current = true;
		}
		setOpenForPath(null);
	};

	return (
		<div className={styles.root}>
			<button
				ref={triggerRef}
				type="button"
				className={styles.trigger}
				aria-label={openLabel}
				aria-expanded={open}
				aria-controls="mobile-drawer"
				onClick={() => setOpenForPath(pathname)}
			>
				<MenuIcon size={22} />
			</button>

			{isClient
				? createPortal(
						<div
							id="mobile-drawer"
							role="dialog"
							aria-modal={open ? 'true' : undefined}
							aria-hidden={!open}
							aria-label={navLabel}
							inert={!open}
							data-open={open ? 'true' : 'false'}
							className={styles.drawer}
						>
							<div className={styles.drawerBackdrop} aria-hidden="true" />
							<div className={styles.drawerScroll}>
								<div className={styles.drawerInner}>
									<div className={styles.drawerHeader}>
										<LocaleSwitcher ariaLabel={languageLabel} />
										<button
											ref={closeRef}
											type="button"
											className={styles.closeBtn}
											aria-label={closeLabel}
											onClick={handleClose}
										>
											<CloseIcon size={24} />
										</button>
									</div>

									<nav aria-label={navLabel} className={styles.drawerNav}>
										<ul className={styles.drawerList}>
											{items.map((item, idx) => {
												const active = pathname === item.href;
												return (
													<li
														key={item.href}
														className={styles.drawerItem}
														style={{'--item-index': idx} as CSSProperties}
													>
														<Link
															href={item.href}
															className={`${styles.drawerLink} ${active ? styles.active : ''}`}
															onClick={() => handleNavigate(item.href)}
														>
															{item.label}
														</Link>
													</li>
												);
											})}
										</ul>
									</nav>

									<div className={styles.drawerFooter}>
										<p className={styles.meta}>{hoursDisplay}</p>
										<p className={styles.meta}>{addressDisplay}</p>
										<a href={phoneHref} className={`tabular ${styles.metaPhone}`}>
											{phoneDisplay}
										</a>
										<a
											href={phoneHref}
											aria-label={phoneAriaLabel}
											className={`btn btn--primary ${styles.drawerCta}`}
										>
											<Phone size={18} />
											<span>{bookLabel}</span>
										</a>
									</div>
								</div>
							</div>
						</div>,
						document.body,
					)
				: null}
		</div>
	);
}
