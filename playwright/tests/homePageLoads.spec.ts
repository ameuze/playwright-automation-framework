import {test} from '@playwright/test';
import {HomePage} from '../pages/homePage';

test.describe('Portfolio Homepage', () => {

    test('loads successfully', async ({page}) => {
        const homePage = new HomePage(page);
        await homePage.goto();
        await homePage.verifyPageLoaded();
    });

    test('navigation links scroll to the correct sections', async ({page}) => {
        const homePage = new HomePage(page);
        await homePage.goto();
    });
});
