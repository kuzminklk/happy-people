/** Deployment-level site metadata that is not user-facing copy. */
export const site = {
	url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://happy-people-khaki.vercel.app',
	name: 'Happy People',
	/** Localized social cards generated from the brand lockup. */
	ogImages: {
		ru: '/og/og-ru.jpg',
		be: '/og/og-be.jpg',
		en: '/og/og-en.jpg',
	},
	ogImageWidth: 1200,
	ogImageHeight: 630,
	instagram: 'https://www.instagram.com/s4l_cafe_volkovysk/',
	/** Project credit links shown in the footer small print. */
	sourceCode: 'https://github.com/kuzminklk/happy-people',
	authorUrl: 'https://kuzminklk.vercel.app/',
	digitalBelarus: 'https://digital-belarus.vercel.app/',
} as const;
