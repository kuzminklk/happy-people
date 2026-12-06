import {describe, expect, it} from 'vitest';
import {resolveTheme} from '@/components/theme/theme';

describe('theme resolution', () => {
	it('respects explicit stored light or dark choices', () => {
		expect(resolveTheme('light', true)).toBe('light');
		expect(resolveTheme('dark', false)).toBe('dark');
	});

	it('falls back to OS preference when storage is empty or invalid', () => {
		expect(resolveTheme(null, false)).toBe('light');
		expect(resolveTheme(null, true)).toBe('dark');
		expect(resolveTheme('invalid', true)).toBe('dark');
		expect(resolveTheme(undefined, false)).toBe('light');
	});
});
