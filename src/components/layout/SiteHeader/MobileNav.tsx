'use client';

import {useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {Link, usePathname} from '@/i18n/navigation';
import LocaleSwitcher from '@/components/ui/LocaleSwitcher';
import {CloseIcon, MenuIcon, Phone} from '@/components/ui/Icons';
import styles from './MobileNav.module.css';

interface NavItem {
	readonly href: string;
	readonly label: string;
}

export default function MobileNav({
	items,
	openLabel,
	closeLabel,
	navLabel,
	languageLabel,
	bookLabel,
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
	phoneHref: string;
	phoneDisplay: string;
	hoursDisplay: string;
	addressDisplay: string;
}) {
	const pathname = usePathname();
	const [openForPath, setOpenForPath] = useState<string | null>(null);
	const open = openForPath === pathname;
	const triggerRef = useRef<HTMLButtonElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!open) return;
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		closeRef.current?.focus();

		const onKey = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setOpenForPath(null);
				triggerRef.current?.focus();
			}
		};
		window.addEventListener('keydown', onKey);
		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener('keydown', onKey);
		};
	}, [open]);

	const handleClose = () => {
		setOpenForPath(null);
		triggerRef.current?.focus();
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

			{open && typeof document !== 'undefined'
				? createPortal(
						<div
							id="mobile-drawer"
							role="dialog"
							aria-modal="true"
							aria-label={navLabel}
							className={styles.drawer}
						>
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
									{items.map((item) => {
										const active = pathname === item.href;
										return (
											<li key={item.href}>
												<Link
													href={item.href}
													className={`${styles.drawerLink} ${active ? styles.active : ''}`}
													onClick={() => setOpenForPath(null)}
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
								<a href={phoneHref} className={`btn btn--primary ${styles.drawerCta}`}>
									<Phone size={18} />
									<span>
										{bookLabel} · {phoneDisplay}
									</span>
								</a>
							</div>
						</div>,
						document.body,
					)
				: null}
		</div>
	);
}
