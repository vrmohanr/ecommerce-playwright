import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
    readonly title: Locator;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;
    readonly sortDropdown: Locator;
    readonly itemPrices: Locator;
    readonly menuButton: Locator;
    readonly logoutLink: Locator;

    constructor(page: Page) {
        super(page);
        this.title = page.locator("[data-test='title']");
        this.cartBadge = page.locator("[data-test='shopping-cart-badge']");
        this.cartLink = page.locator("[data-test='shopping-cart-link']");
        this.sortDropdown = page.locator("[data-test='product-sort-container']");
        this.itemPrices = page.locator("[data-test='inventory-item-price']");
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
    }

    async addToCart(productName: string): Promise<void> {
        await this.page.locator(`#add-to-cart-${this.slug(productName)}`).click();
    }

    async removeFromCart(productName: string): Promise<void> {
        await this.page.locator(`#remove-${this.slug(productName)}`).click();
    }

    async sortBy(visibleText: string): Promise<void> {
        await this.sortDropdown.selectOption({ label: visibleText }); // Java: new Select(el).selectByVisibleText()
    }

    async getPrices(): Promise<number[]> {
        await this.itemPrices.first().waitFor();                      // make sure the list has loaded
        const texts = await this.itemPrices.allTextContents();        // Java: findElements + getText loop
        return texts.map((t) => Number(t.replace('$', '').trim()));
    }

    async openCart(): Promise<void> {
        await this.cartLink.click();
    }

    async logout(): Promise<void> {
        await this.menuButton.click();
        await this.logoutLink.click(); // waits for the slide-in menu by itself
    }
}