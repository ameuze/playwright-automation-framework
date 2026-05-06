import { Page, Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;

    readonly desktopNav: Locator;

    readonly aboutLink: Locator;
    readonly skillsLink: Locator;
    readonly projectsLink: Locator;
    readonly liveDemoLink: Locator;
    readonly contactLink: Locator;

    readonly aboutHeading: Locator;
    readonly skillsHeading: Locator;
    readonly projectsHeading: Locator;
    readonly liveDemoHeading: Locator;
    readonly contactHeading: Locator;

    readonly watchTestsButton: Locator;
    readonly viewResumeButton: Locator;
    readonly downloadResumeButton: Locator;
    readonly testSuiteDropdown: Locator;
    readonly allPassedBadge: Locator;
    readonly testRunnerOutput: Locator;

    constructor(page: Page) {
        this.page = page;

        this.desktopNav = page.locator('.hidden.md\\:flex.items-center.gap-6');

        this.aboutLink = page.getByRole('link', { name: 'About' });
        this.skillsLink = page.getByRole('link', { name: 'Skills' });
        this.projectsLink = page.getByRole('link', { name: 'Projects' });
        this.liveDemoLink = page.getByRole('link', { name: 'Live Demo' });
        this.contactLink = page.getByRole('link', { name: 'Contact' });

        this.watchTestsButton = page.getByRole('button', { name: 'Run Tests' });
        this.viewResumeButton = page.getByRole('link', { name: 'View Resume' });
        this.downloadResumeButton = page.getByRole('link', { name: 'Download Resume' });
        this.testSuiteDropdown = page.getByRole('combobox');
        this.allPassedBadge = page.getByText('All Passed');
        this.testRunnerOutput = page.locator('div.p-4.font-mono.text-sm.leading-relaxed.overflow-auto.relative');

        this.aboutHeading = page.getByRole('heading', { name: 'About Me' });
        this.skillsHeading = page.getByRole('heading', { name: 'Skills' });
        this.projectsHeading = page.getByRole('heading', { name: 'Projects' });
        this.liveDemoHeading = page.getByRole('heading', { name: 'Live Test Runner' });
        this.contactHeading = page.getByRole('heading', { name: 'Get In Touch' });
    }

    async goto() {
        await this.page.goto('/');
    }

    async goToAbout() {
        await this.aboutLink.click();
    }

    async goToSkills() {
        await this.skillsLink.click();
    }

    async goToProjects() {
        await this.projectsLink.click();
    }

    async goToLiveDemo() {
        await this.liveDemoLink.click();
    }

    async goToContact() {
        await this.contactLink.click();
    }
}