export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 's4l-theme';
export const PREFERS_DARK_QUERY = '(prefers-color-scheme: dark)';
export const THEME_EVENT = 's4l-theme-change';

let transitionTimer: number | undefined;

/**
 * Resolve active theme from a stored user choice and OS colour preference.
 */
export function resolveTheme(stored: string | null | undefined, prefersDark: boolean): Theme {
	if (stored === 'light' || stored === 'dark') return stored;
	return prefersDark ? 'dark' : 'light';
}

/**
 * Read the current theme from `<html data-theme>`, falling back to storage/OS.
 */
export function readClientTheme(): Theme {
	if (typeof document === 'undefined') return 'light';
	const attr = document.documentElement.dataset.theme;
	if (attr === 'light' || attr === 'dark') return attr;
	try {
		const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
		const prefersDark = Boolean(window.matchMedia?.(PREFERS_DARK_QUERY).matches);
		return resolveTheme(stored, prefersDark);
	} catch {
		return 'light';
	}
}

/**
 * Apply and persist the selected theme across tabs/components without cookies.
 */
export function applyTheme(theme: Theme): void {
	if (typeof document === 'undefined') return;
	const root = document.documentElement;
	const reduceMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

	if (!reduceMotion) {
		root.classList.add('theme-transition');
		window.clearTimeout(transitionTimer);
		transitionTimer = window.setTimeout(() => {
			root.classList.remove('theme-transition');
		}, 360);
	}

	root.dataset.theme = theme;
	root.style.colorScheme = theme;
	try {
		window.localStorage.setItem(THEME_STORAGE_KEY, theme);
	} catch {
		// Storage may be disabled in private browsing; attribute update still applies.
	}
	window.dispatchEvent(new Event(THEME_EVENT));
}
