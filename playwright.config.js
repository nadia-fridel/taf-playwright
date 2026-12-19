export default {
    testDir: './tests',
    globalSetup: './service/globalSetup.js',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: 0,
    workers: 2,
    reporter: [
        ['list'],
        ['html', { outputFolder: 'playwright-report-ui', open: 'never' }]
    ],

    use: {
        baseURL: 'https://practicesoftwaretesting.com',
        locale: 'es-AR',
        trace: 'on-first-retry',
        headless: true,
    },

    projects: [
        {
            name: 'chromium',
            use: {
                browserName: 'chromium',
                channel: 'chrome',
            },
        },
    ],
};


