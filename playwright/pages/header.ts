import {Locator, Page, test} from '@playwright/test';

export class HeaderPage {
    readonly page: Page;
    readonly cartLink: Locator;
    readonly returnsAndOrdersLink: Locator;

    readonly url: string = '/cart';

    constructor(page: Page) {
        this.page = page;
        this.cartLink = page.locator('a[href="/cart"]').describe('cart link');
        this.returnsAndOrdersLink = page.getByRole('link', { name: 'Returns & Orders' }).describe('returns and orders link');
    }

    async clickCartLink() {
        await test.step('Click cart link', async () => {
            await this.cartLink.click();
        });
    }

    async clickReturnsAndOrdersLink() {
        await test.step('Click returns and orders link', async () => {
            await this.returnsAndOrdersLink.click();
        });
    }
}