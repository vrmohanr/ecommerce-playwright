import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { config } from '../support/config';

export class LoginPage extends BasePage {
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.usernameInput = page.locator('#user-name');          // Java: By.id("user-name")
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator("[data-test='error']");  // Java: By.cssSelector(...)
    }

    async open(): Promise<void> {
        await this.page.goto(config.baseUrl);                      // Java: driver.get(url)
    }

    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);                   // Java: clear() + sendKeys()
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}