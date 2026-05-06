import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';

const testSuites = [
    {
        label: 'SauceDemo E2E Suite',
        value: 'demo-saucedemo',
        outputText: 'SauceDemo E2E Suite',
    },
    {
        label: 'Portfolio Tests',
        value: 'portfolio',
        outputText: 'Portfolio Website Tests',
    },
    {
        label: 'Performance Suite',
        value: 'performance',
        outputText: 'Performance',
    },
];

test('clickTestRunnerList - select and run each test suite', async ({ page }) => {
    test.setTimeout(180000);

    const homePage = new HomePage(page);

    await homePage.goto();
    await homePage.goToLiveDemo();
    await expect(homePage.liveDemoHeading).toBeInViewport();

    for (const suite of testSuites) {
        await test.step(`Select and run "${suite.label}"`, async () => {
            await expect(homePage.testSuiteDropdown).toBeVisible();
            await expect(homePage.testSuiteDropdown).toBeEnabled();

            await homePage.testSuiteDropdown.selectOption(suite.value);
            await expect(homePage.testSuiteDropdown).toHaveValue(suite.value);

            await expect(homePage.watchTestsButton).toBeEnabled({ timeout: 60000 });
            await homePage.watchTestsButton.click();

            await expect(homePage.testRunnerOutput).toContainText(suite.outputText, {
                timeout: 60000,
            });

            await expect(homePage.testRunnerOutput).toContainText('passed', {
                timeout: 60000,
            });

            await expect(homePage.allPassedBadge).toBeVisible({ timeout: 60000 });

            await expect(homePage.watchTestsButton).toBeEnabled({ timeout: 60000 });
        });
    }
});