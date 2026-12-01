import { Page } from '@playwright/test';

// Parent class for all page objects.
// No wait helpers: Playwright waits for elements automatically.
export abstract class BasePage {
    constructor(protected readonly page: Page) {}

    /** "Sauce Labs Backpack" -> "sauce-labs-backpack" (SauceDemo builds button ids this way) */
    protected slug(productName: string): string {
        return productName.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
    }
}