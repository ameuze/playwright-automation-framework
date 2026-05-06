import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test('navigation links scroll to the correct sections', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();

    const sections = [
        { name: 'About', action: () => homePage.goToAbout(), heading: homePage.aboutHeading },
        { name: 'Skills', action: () => homePage.goToSkills(), heading: homePage.skillsHeading },
        { name: 'Projects', action: () => homePage.goToProjects(), heading: homePage.projectsHeading },
        { name: 'Contact', action: () => homePage.goToContact(), heading: homePage.contactHeading },
    ];

    for (const section of sections) {
        await test.step(`Navigate to ${section.name} section`, async () => {
            await section.action();
            await expect(section.heading).toBeInViewport();
        });
    }
});

test('desktop nav links are all clickable and scroll to their sections', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();

    const sections = [
        { name: 'About', heading: homePage.aboutHeading },
        { name: 'Skills', heading: homePage.skillsHeading },
        { name: 'Projects', heading: homePage.projectsHeading },
        { name: 'Live Demo', heading: homePage.liveDemoHeading },
        { name: 'Contact', heading: homePage.contactHeading },
    ];

    for (const section of sections) {
        await test.step(`Click "${section.name}" in desktop nav`, async () => {
            const link = homePage.desktopNav.getByRole('link', { name: section.name });
            await expect(link).toBeVisible();
            await link.click();
            await expect(section.heading).toBeInViewport();
        });
    }
});