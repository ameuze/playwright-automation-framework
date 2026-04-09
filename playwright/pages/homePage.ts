import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly heading: Locator;
    readonly linkedinLink: Locator;
    readonly githubLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.locator('h1');
        this.linkedinLink = page.getByRole('link', { name: /linkedin/i });
        this.githubLink = page.getByRole('link', { name: /github/i });
    }

    async goto() {
        await this.page.goto('/');
    }

    async verifyPageLoaded() {
        await expect(this.heading).toBeVisible();
    }

    async verifyNavLinksVisible() {
        await expect(this.linkedinLink).toBeVisible();
        await expect(this.githubLink).toBeVisible();
    }
}