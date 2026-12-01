import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { ProductsPage } from '../pages/ProductsPage';

When('the user adds {string} to the cart', async function (this: CustomWorld, product: string) {
    await new ProductsPage(this.page).addToCart(product);
});

When('the user removes {string} from the cart', async function (this: CustomWorld, product: string) {
    await new ProductsPage(this.page).removeFromCart(product);
});

Then('the cart badge should show {string}', async function (this: CustomWorld, count: string) {
    await expect(new ProductsPage(this.page).cartBadge).toHaveText(count);
});

Then('the cart badge should not be displayed', async function (this: CustomWorld) {
    await expect(new ProductsPage(this.page).cartBadge).toBeHidden();
});

When('the user sorts products by {string}', async function (this: CustomWorld, option: string) {
    await new ProductsPage(this.page).sortBy(option);
});

Then('the product prices should be in ascending order', async function (this: CustomWorld) {
    const actual = await new ProductsPage(this.page).getPrices();
    const sorted = [...actual].sort((a, b) => a - b);
    expect(actual).toEqual(sorted);
});

When('the user opens the cart', async function (this: CustomWorld) {
    await new ProductsPage(this.page).openCart();
});

When('the user logs out', async function (this: CustomWorld) {
    await new ProductsPage(this.page).logout();
});