import { Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, firefox, webkit } from '@playwright/test';
import { CustomWorld } from './world';
import { config } from './config';

setDefaultTimeout(60 * 1000); // one step may take up to 60 seconds

// Runs before every scenario (like @Before in Java)
Before(async function (this: CustomWorld) {
    const browserType = { chromium, firefox, webkit }[config.browser] ?? chromium;
    this.browser = await browserType.launch({ headless: config.headless });
    this.context = await this.browser.newContext({ viewport: { width: 1366, height: 768 } });
    this.context.setDefaultTimeout(config.timeoutMs);
    this.page = await this.context.newPage();
});

// Runs after every scenario (like @After in Java)
After(async function (this: CustomWorld, { result }) {
    if (result?.status === Status.FAILED && this.page) {
        const png = await this.page.screenshot({ fullPage: true });
        this.attach(png, 'image/png'); // appears in the HTML report
    }
    await this.context?.close();
    await this.browser?.close();
});