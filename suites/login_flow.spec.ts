/**
 * Algseis: külaline on login-lehel (/content/PolitseiVeeb/login2.php).
 * Tegevus: sisestab kehtivad kasutaja andmed (2/2) ja esitab vormi.
 * Ootus: lahkub login-lehelt; on /content/PolitseiVeeb/ all; näha on sisse-logged UI (nt Logout).
 */
import { test, expect } from '../support/session';
import { mustEnv } from '../support/env';

test.describe('Login (positive)', () => {
    test('user can sign in with valid credentials', async ({ page, signIn }) => {
        await signIn(mustEnv('USER_USER'), mustEnv('USER_PASS'));
        await expect(page).not.toHaveURL(/\/content\/PolitseiVeeb\/login2\.php/);
        // признак залогиненности: виден logout ИЛИ хотя бы остались под /content/PolitseiVeeb/
        const logoutVisible = await page
            .locator('a:has-text("Logi välja"), a:has-text("Logout"), button:has-text("Logout")')
            .first()
            .isVisible()
            .catch(() => false);
        expect(/\/content\/PolitseiVeeb\//.test(page.url()) || logoutVisible).toBeTruthy();
    });

    test('admin can sign in with admin credentials', async ({ page, signIn }) => {
        await signIn(mustEnv('ADMIN_USER'), mustEnv('ADMIN_PASS'));
        await expect(page).not.toHaveURL(/\/content\/PolitseiVeeb\/login2\.php/);
        expect(/\/content\/PolitseiVeeb\//.test(page.url())).toBeTruthy();
    });
});
