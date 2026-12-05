import {Lora, Manrope} from 'next/font/google';

const lora = Lora({
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600'],
	style: ['normal', 'italic'],
	variable: '--font-serif',
	display: 'swap',
});

const manrope = Manrope({
	subsets: ['latin', 'cyrillic'],
	weight: ['400', '500', '600', '700'],
	variable: '--font-sans',
	display: 'swap',
});

export const fontVariables = `${lora.variable} ${manrope.variable}`;
