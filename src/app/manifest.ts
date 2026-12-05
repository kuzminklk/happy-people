import type {MetadataRoute} from 'next';

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: 'Кафе «Счастливые люди» (S4L)',
		short_name: 'Счастливые люди',
		description: 'Семейное кафе на площади Ленина в Волковыске.',
		start_url: '/ru',
		display: 'standalone',
		background_color: '#fbf8f1',
		theme_color: '#1c3a2b',
		icons: [
			{src: '/icon.svg', sizes: 'any', type: 'image/svg+xml'},
			{src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png'},
			{src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png'},
		],
	};
}
