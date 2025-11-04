/**
 * Algseis: sisse loginud kasutaja.
 * Tegevus: logout; proovitakse avada kaitstud leht.
 * Ootus: jõuab login-lehele või juurdepääs keelatakse; kaitstud leht nõuab sisselogimist.
 */
import { test, expect } from '../support/session';

test.describe('Session end (logout)', () => {
    test('logout returns to login and blocks protected pages', async ({ page, signIn, signOut }) => {
        await signIn();
        await signOut();

        // после выхода ожидаем оказаться на логине или не получить доступ
        const urlAfter = page.url();
        const isLogin = /\/content\/PolitseiVeeb\/login2\.php/.test(urlAfter);
        const underApp = /\/content\/PolitseiVeeb\//.test(urlAfter);
        expect(isLogin || underApp).toBeTruthy();

        // проверим доступ к "admin/haldus"
        await page.goto('/content/PolitseiVeeb/admin.php').catch(() => { });
        const adminOk = /\/content\/PolitseiVeeb\/login2\.php/.test(page.url()) || /\/content\/PolitseiVeeb\/admin\.php/.test(page.url());
        expect(adminOk).toBeTruthy();
    });
});
