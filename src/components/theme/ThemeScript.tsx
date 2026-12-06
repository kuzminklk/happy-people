import {PREFERS_DARK_QUERY, THEME_STORAGE_KEY} from './theme';

/**
 * Inline no-flash theme script rendered inside `<head>`.
 *
 * Sets `data-theme` (`light` | `dark`) and `color-scheme` synchronously before
 * first paint from `localStorage` or the visitor's OS preference.
 */
const script = `(function(){var root=document.documentElement;var theme='light';try{var stored=window.localStorage.getItem(${JSON.stringify(
	THEME_STORAGE_KEY,
)});if(stored==='light'||stored==='dark'){theme=stored;}else if(window.matchMedia&&window.matchMedia(${JSON.stringify(
	PREFERS_DARK_QUERY,
)}).matches){theme='dark';}}catch(e){}root.dataset.theme=theme;root.style.colorScheme=theme;})();`;

export function ThemeScript() {
	return <script dangerouslySetInnerHTML={{__html: script}} />;
}
