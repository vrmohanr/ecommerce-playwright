import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { CheckoutPage } from '../pages/CheckoutPage';

When('the user proceeds to checkout', async function (this: CustomWorld) {
    await new CheckoutPage(this.page).startCheckout();
});

When(
    'the user enters first name {string}, last name {string} and postal code {string}',
    async function (this: CustomWorld, first: string, last: string, zip: string) {
        await new CheckoutPage(this.page).enterInformation(first, last, zip);
    },
);

When('the user finishes the order', async function (this: CustomWorld) {
    await new CheckoutPage(this.page).finish();
});

Then('the confirmation message {string} should be displayed', async function (this: CustomWorld, expected: string) {
    await expect(new CheckoutPage(this.page).confirmationMessage).toHaveText(expected);
});