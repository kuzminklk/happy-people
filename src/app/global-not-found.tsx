import type {Metadata} from 'next';
import Link from 'next/link';
import {fontVariables} from '@/lib/fonts';
import BrandMark from '@/components/ui/BrandMark';
import {ThemeScript} from '@/components/theme/ThemeScript';
import ThemeSwitcher from '@/components/theme/ThemeSwitcher';
import './globals.css';

/**
 * Root not-found document.
 *
 * The root layout lives inside the `[locale]` dynamic segment, so Next.js
 * renders unmatched routes through this file instead of a route-level
 * `not-found.tsx`.
 */
export const metadata: Metadata = {
	title: '404 — Кафе «Счастливые люди»',
	robots: {index: false, follow: false},
};

const copy = {
	ru: {
		title: 'Страница не найдена',
		text: 'Возможно, ссылка устарела. Возвращайтесь на главную страницу кафе.',
		home: 'На главную',
	},
	be: {
		title: 'Старонка не знойдзена',
		text: 'Магчыма, спасылка састарэла. Вяртайцеся на галоўную старонку кафэ.',
		home: 'На галоўную',
	},
	en: {
		title: 'Page not found',
		text: 'That page may have moved. Head back to the café home page.',
		home: 'Back home',
	},
} as const;

const locales = [
	{code: 'ru', label: 'Русский'},
	{code: 'be', label: 'Беларуская'},
	{code: 'en', label: 'English'},
] as const;

export default function GlobalNotFound() {
	return (
		<html lang="ru" className={fontVariables} suppressHydrationWarning>
			<head>
				<ThemeScript />
			</head>
			<body>
				<main id="main">
					<div className="container" style={{paddingBlock: 'var(--section-y)'}}>
						<div
							style={{
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'space-between',
								gap: '1rem',
								marginBottom: '2.5rem',
							}}
						>
							<Link href="/ru" aria-label="Кафе «Счастливые люди»">
								<BrandMark title="Счастливые люди" eyebrow="Кафе · Волковыск" />
							</Link>
							<ThemeSwitcher
								toDarkLabel="Переключить на тёмную тему"
								toLightLabel="Переключить на светлую тему"
							/>
						</div>

						<p className="kicker">404</p>
						<h1
							className="display"
							style={{fontSize: 'var(--text-h1)', marginTop: '0.75rem', marginBottom: '2rem'}}
						>
							{copy.ru.title}
						</h1>

						<div
							style={{
								display: 'grid',
								gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
								gap: '1.5rem',
								paddingBlock: '2rem',
								borderTop: '1px solid var(--border)',
								borderBottom: '1px solid var(--border)',
							}}
						>
							{locales.map((loc) => (
								<div
									key={loc.code}
									style={{display: 'flex', flexDirection: 'column', gap: '0.65rem'}}
								>
									<p className="label">{loc.label}</p>
									<h2 className="display" style={{fontSize: '1.35rem'}}>
										{copy[loc.code].title}
									</h2>
									<p style={{color: 'var(--ink-muted)', fontSize: 'var(--text-small)'}}>
										{copy[loc.code].text}
									</p>
									<div style={{marginTop: '0.35rem'}}>
										<Link href={`/${loc.code}`} className="btn btn--secondary">
											{copy[loc.code].home}
										</Link>
									</div>
								</div>
							))}
						</div>
					</div>
				</main>
			</body>
		</html>
	);
}
