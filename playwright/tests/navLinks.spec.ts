import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test('nav links are visible', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();
    await homePage.verifyNavLinksVisible();
});
