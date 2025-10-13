import { Locator, Page } from '@playwright/test'

export class ScrollUpPage {
    readonly page: Page
    readonly scrollButton: Locator
    constructor(page: Page) {
        this.page = page
        this.scrollButton = page.locator('#scrollUp')
    }

    async goto() {
        await this.page.goto(process.env.BASE_URL!)
    }
    async scrollTo(page: Page, percent: number) {
        if (percent < 0.1 || percent > 1) {
            throw new Error("Scroll percentage must be between 0.1 and 1");
        }
        await page.evaluate(p => {
            window.scrollTo({
                top: document.body.scrollHeight * p,
                behavior: "instant"  // use smooth scrolling if your app has animations
            });
        }, percent);

    }
    async pageOnTop(page: Page) {
        const scrollY = await page.evaluate(() => window.scrollY);
        return scrollY == 0 ? true : false
    }

}