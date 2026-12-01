import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { config } from '../support/config';

Given('the user is on the login page', async function (this: CustomWorld) {
    await new LoginPage(this.page).open();
});

Given('the user is logged in as {string}', async function (this: CustomWorld, username: string) {
    const loginPage = new LoginPage(this.page);
    await loginPage.open();
    await loginPage.login(username, config.password);
    await expect(new ProductsPage(this.page).title).toHaveText('Products');
});

When(
    'the user logs in with username {string} and password {string}',
    async function (this: CustomWorld, username: string, password: string) {
        await new LoginPage(this.page).login(username, password);
    },
);

Then('the products page should be displayed', async function (this: CustomWorld) {
    await expect(new ProductsPage(this.page).title).toHaveText('Products');
});

Then('the error message {string} should be displayed', async function (this: CustomWorld, expected: string) {
    await expect(new LoginPage(this.page).errorMessage).toHaveText(expected);
});

Then('the login page should be displayed', async function (this: CustomWorld) {
    await expect(new LoginPage(this.page).loginButton).toBeVisible();
});