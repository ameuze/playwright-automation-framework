import { test, expect } from '@/playwright/fixtures/index.fixtures';
import 'dotenv/config';

const secrets: NodeJS.ProcessEnv = process.env;

test.describe('Header Functionality', () => {
    test('should redirect to orders page when clicking Returns & Orders', async ({ loginPage, productsPage, headerPage, ordersPage }) => {
        await test.step('Login and wait for products page', async () => {
            await loginPage.load();
            await loginPage.waitLoad();
            await loginPage.submitSignInForm(secrets.SUCCESSFUL_USERNAME, secrets.SUCCESSFUL_PASSWORD);
            await productsPage.waitLoad();
        });

        await headerPage.clickReturnsAndOrdersLink();

        await ordersPage.waitLoad();
        await expect(ordersPage.page).toHaveURL(ordersPage.url);
    });
});
