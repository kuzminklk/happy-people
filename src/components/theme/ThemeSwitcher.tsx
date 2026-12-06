'use client';

import {useSyncExternalStore} from 'react';
import {Moon, Sun} from '@/components/ui/Icons';
import {
	PREFERS_DARK_QUERY,
	THEME_EVENT,
	THEME_STORAGE_KEY,
	applyTheme,
	readClientTheme,
	type Theme,
} from './theme';
import styles from './ThemeSwitcher.module.css';

function subscribe(callback: () => void) {
	if (typeof window === 'undefined') return () => {};
	const media = window.matchMedia?.(PREFERS_DARK_QUERY);
	const onStorage = (event: StorageEvent) => {
		if (event.key === THEME_STORAGE_KEY) callback();
	};

	window.addEventListener(THEME_EVENT, callback);
	window.addEventListener('storage', onStorage);
	media?.addEventListener('change', callback);

	return () => {
		window.removeEventListener(THEME_EVENT, callback);
		window.removeEventListener('storage', onStorage);
		media?.removeEventListener('change', callback);
	};
}

const getServerSnapshot = (): Theme => 'light';

export default function ThemeSwitcher({
	toDarkLabel,
	toLightLabel,
}: {
	toDarkLabel: string;
	toLightLabel: string;
}) {
	const theme = useSyncExternalStore(subscribe, readClientTheme, getServerSnapshot);
	const isDark = theme === 'dark';
	const nextLabel = isDark ? toLightLabel : toDarkLabel;

	const handleToggle = () => {
		applyTheme(isDark ? 'light' : 'dark');
	};

	return (
		<button
			type="button"
			className={styles.button}
			onClick={handleToggle}
			aria-label={nextLabel}
			aria-pressed={isDark}
			title={nextLabel}
		>
			{isDark ? <Sun size={17} /> : <Moon size={17} />}
		</button>
	);
}
