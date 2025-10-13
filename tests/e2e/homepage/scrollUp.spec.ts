import { ScrollUpPage } from "@pages/homepage/scrollUpPage";
import test, { expect } from "@playwright/test";

test.describe('Scroll Functionality', () => {

    test.beforeEach(async ({ page }) => {
        const scrollPage = new ScrollUpPage(page);
        await scrollPage.goto()

    })
    
    test("Verify Scrollup using Arrow button works", async ({ page }) => {
        const scrollPage = new ScrollUpPage(page);
        await scrollPage.scrollTo(page, 0.5)
        await expect(scrollPage.scrollButton).toBeVisible()

        //click scrollButton
        await scrollPage.scrollButton.click()

        //await for animation to finish
        await page.waitForTimeout(500);
        expect(await scrollPage.pageOnTop(page)).toBe(true)
    })

    test('Verify manual scroll', async ({ page }) => {
        const scrollPage = new ScrollUpPage(page);
        //scroll to bottom
        await scrollPage.scrollTo(page, 1);
        await expect(page.getByText('Subscription')).toBeVisible()

        await scrollPage.scrollTo(page, 0.1);
        await page.waitForTimeout(500);
        await expect(page.getByText('Home')).toBeVisible()

    })



})
