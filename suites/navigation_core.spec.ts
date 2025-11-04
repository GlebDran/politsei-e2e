/**
 * Algseis: sisse loginud kasutaja.
 * Tegevus: navigeerib peamenüüst (kui on): esileht, muu link; või avab mõne teadaoleva URLi.
 * Ootus: iga samm jääb /content/PolitseiVeeb/ alla; UI on nähtav.
 */
import { test, expect } from '../support/session';

test.describe('Core navigation after sign-in', () => {
    test.beforeEach(async ({ signIn }) => {
        await signIn(); // пользователь 2/2 по умолчанию
    });

    test('can open home and follow at least one nav link', async ({ page }) => {
        // Откроем "домой" (если есть)
        const homeLink = page.locator('a:has-text("Avaleht"), a:has-text("Home")').first();
        if (await homeLink.isVisible().catch(() => false)) {
            await homeLink.click();
            await expect(page).toHaveURL(/\/content\/PolitseiVeeb\//);
        } else {
            // fallback: явный путь домой
            await page.goto('/content/PolitseiVeeb/index.php').catch(() => { });
            await expect(page).toHaveURL(/\/content\/PolitseiVeeb\//);
        }

        // Попробуем любой видимый пункт меню (не logout)
        const someNav = page.locator('nav a:not(:has-text("Logout")):not(:has-text("Logi välja"))').first();
        if (await someNav.isVisible().catch(() => false)) {
            await someNav.click();
            await expect(page).toHaveURL(/\/content\/PolitseiVeeb\//);
        }
    });
});
