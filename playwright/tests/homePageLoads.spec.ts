import { test } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test('portfolio homepage loads', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();
    await homePage.verifyPageLoaded();
});
