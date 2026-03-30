import {Locator, Page, test} from '@playwright/test';

export class OrdersPage {
    readonly page: Page;
    readonly pageHeading: Locator;

    readonly url: string = '/orders';

    constructor(page: Page) {
        this.page = page;
        this.pageHeading = page.getByRole('heading', { name: 'Your Orders' }).describe('orders page heading');
    }

    async waitLoad() {
        await test.step('Wait for orders page to load', async () => {
            await this.pageHeading.waitFor({ state: 'visible' });
        });
    }
}