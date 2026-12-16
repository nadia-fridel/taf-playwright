import { defineConfig } from '@playwright/test';
import { API_BASE_URL } from './config/apiConfig.js';

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: 0,
    workers: 2,
    reporter: 'list',
    timeout: 15000,

    use: {
        baseURL: API_BASE_URL,
    },
});

