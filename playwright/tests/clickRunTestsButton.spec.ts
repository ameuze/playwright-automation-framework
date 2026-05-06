import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test('"Watch Tests Run Live" button is clickable', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();
    await homePage.goToLiveDemo();

    await expect(homePage.watchTestsButton).toBeVisible();
    await homePage.watchTestsButton.click();
});
