// Settings for the whole framework.
// Override any value from PowerShell, e.g.:  $env:HEADLESS="true"; npm test
export const config = {
    baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com/',
    browser: process.env.BROWSER ?? 'chromium', // chromium | firefox | webkit
    headless: (process.env.HEADLESS ?? 'false') === 'true',
    timeoutMs: Number(process.env.TIMEOUT_MS ?? 10000),
    password: process.env.PASSWORD ?? 'secret_sauce',
};