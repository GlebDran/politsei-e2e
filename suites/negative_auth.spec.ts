/**
 * Algseis: külaline on login-lehel.
 * Tegevus: esitab tühja vormi / proovib vale parooliga.
 * Ootus: jääb login-lehele; juurdepääsu ei anta.
 */
import { test, expect } from '@playwright/test';

test.describe('Login (negative)', () => {
    test('empty submit keeps user on login2.php', async ({ page }) => {
        await page.goto('/content/PolitseiVeeb/login2.php');
        // Нажмём Enter в первом видимом текстовом поле
        const user = page.locator('input:not([type="hidden"]):not([type="password"]):not([disabled])').first();
        await expect(user).toBeVisible();
        await user.focus();
        await user.press('Enter');
        await expect(page).toHaveURL(/\/content\/PolitseiVeeb\/login2\.php/);
    });

    test('wrong password keeps user on login2.php', async ({ page }) => {
        await page.goto('/content/PolitseiVeeb/login2.php');
        const loginInput = page.locator(
            'input[name="login"], #login, input:not([type="hidden"]):not([type="password"])'
        ).first();
        const pwd = page.locator('input[name="pass"], input[name="password"], #password, input[type="password"]').first();
        await loginInput.fill('2');
        await pwd.fill('___wrong___');
        await pwd.press('Enter');
        await expect(page).toHaveURL(/\/content\/PolitseiVeeb\/login2\.php/);
    });
});
