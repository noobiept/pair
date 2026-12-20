import { expect, test, vi } from 'vitest';

import { initI18n } from './i18n';

test('an unsupported language only requests the English translations', async () => {
    const request = vi
        .spyOn(globalThis, 'fetch')
        .mockImplementation(async () =>
            Response.json({ 'bottom-menu.restart': 'Restart' }),
        );
    const originalUrl = location.href;
    history.replaceState(null, '', '?lng=fr-CA');

    try {
        const t = await initI18n();

        expect(request.mock.calls.map(([url]) => url)).toEqual([
            './locales/en/translation.json',
        ]);
        expect(t('bottom-menu.restart')).toBe('Restart');
    } finally {
        request.mockRestore();
        history.replaceState(null, '', originalUrl);
    }
});
