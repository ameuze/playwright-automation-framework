import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test('"View Resume" button opens resume in a new tab', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();

    await expect(homePage.viewResumeButton).toBeVisible();

    const [popup] = await Promise.all([
        page.waitForEvent('popup'),
        homePage.viewResumeButton.click(),
    ]);

    await expect(popup).toBeTruthy();
});

test('"Download Resume" button triggers a file download', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();

    await expect(homePage.downloadResumeButton).toBeVisible();

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        homePage.downloadResumeButton.click(),
    ]);

    expect(download.suggestedFilename()).toBeTruthy();
});
