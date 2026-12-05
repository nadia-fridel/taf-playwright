import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';

import userData from '../data/userData.js';
import RegisterPage from '../business/pages/RegisterPage.js';
import LoginPage from '../business/pages/LoginPage.js';

const authFile = path.resolve('service/.auth/user.json');

async function globalSetup(config) {
    const browser = await chromium.launch();

    try {
        const context = await browser.newContext({
            baseURL: config.projects[0].use.baseURL,
            locale: 'es-AR'
        });

        const page = await context.newPage();
        const loginPage = new LoginPage(page);

        await loginPage.open();
        await loginPage.login(userData.email, userData.password);

        try {
            await page.waitForURL(
                url => url.pathname === '/account',
                { timeout: 10000 }
            );
        } catch (error) {
            if (page.url().includes('/auth/login')) {
                const registerPage = new RegisterPage(page);

                await registerPage.open();
                await registerPage.register(userData);

                await page.waitForURL(
                    url => url.pathname === '/auth/login',
                    { timeout: 15000 }
                );

                await loginPage.login(userData.email, userData.password);

                await page.waitForURL(
                    url => url.pathname === '/account',
                    { timeout: 15000 }
                );
            } else {
                throw error;
            }
        }

        await fs.mkdir(path.dirname(authFile), { recursive: true });
        await context.storageState({ path: authFile });
    } finally {
        await browser.close();
    }
}

export default globalSetup;





