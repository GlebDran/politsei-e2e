import { test as base, expect as pwExpect } from '@playwright/test';
import { mustEnv } from './env';

type Session = {
    signIn: (username?: string, password?: string) => Promise<void>;
    signOut: () => Promise<void>;
};

async function gotoLogin(page: import('@playwright/test').Page) {
    // точный путь логина
    await page.goto('/content/PolitseiVeeb/login2.php', { waitUntil: 'domcontentloaded' });
}

async function findLoginControls(page: import('@playwright/test').Page) {
    // username: первый видимый текстовый инпут (не hidden, не password)
    const user = page.locator(
        [
            'input[name="login"]',
            '#login',
            'input[name*="user" i]',
            'input[name*="kasutaja" i]',
            'input[name="email"]',
            'input[type="text"]',
            'input:not([type="hidden"]):not([type="password"]):not([disabled])'
        ].join(', ')
    ).first();

    // password: любой видимый password
    const pwd = page.locator(
        [
            'input[name="pass"]',
            'input[name="password"]',
            '#password',
            'input[type="password"]'
        ].join(', ')
    ).first();

    return { user, pwd };
}

export const test = base.extend<Session>({
    signIn: async ({ page }, use) => {
        const doLogin = async (
            username = mustEnv('USER_USER'),
            password = mustEnv('USER_PASS')
        ) => {
            await gotoLogin(page);
            const { user, pwd } = await findLoginControls(page);

            await pwExpect(user).toBeVisible({ timeout: 5000 });
            await pwExpect(pwd).toBeVisible({ timeout: 5000 });

            await user.fill(username);
            await pwd.fill(password);

            // submit via Enter, без поиска кнопок
            await pwd.press('Enter');
            await page.waitForLoadState('domcontentloaded');
        };
        await use(doLogin);
    },

    signOut: async ({ page }, use) => {
        const doLogout = async () => {
            // типичные варианты выхода
            const logoutLink = page.locator(
                [
                    'a:has-text("Logi välja")',
                    'a:has-text("Log out")',
                    'a:has-text("Logout")',
                    'button:has-text("Logi välja")',
                    'button:has-text("Logout")'
                ].join(', ')
            ).first();

            if (await logoutLink.isVisible().catch(() => false)) {
                await logoutLink.click();
            } else {
                // запасной вариант: явный URL логаута (если есть)
                await page.goto('/content/PolitseiVeeb/logout.php').catch(() => { });
            }
            await page.waitForLoadState('domcontentloaded');
        };
        await use(doLogout);
    }
});

export const expect = pwExpect;
