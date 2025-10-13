import { Locator, Page } from '@playwright/test';

export class Global {
    static ProductContainer(page: Page): Locator {
        return page.locator('.features_items');
    }
    static ProductFooter(page: Page): Locator {
        return page.locator('.features_items .product-image-wrapper .choose');
    }
    static ProductViewLink(page: Page): Locator {
        return page.locator('.features_items .product-image-wrapper .choose a');
    }
    static ProductHoverModal(page: Page): Locator {
        return page.locator('.features_items .product-image-wrapper .product-overlay');
    }
    static CartModal(page: Page): Locator {
        return page.locator('#cartModal')
    }
    static async getValidationMessage(locator: Locator) {
        return await locator.evaluate((el: HTMLInputElement) => el.validationMessage);
    }
    static async addToCart(itemId: number, page: Page) {
        //has to be in home page or in Products link
        return page.locator(`a[data-product-id="${itemId}"]`)
    }
    static async gotoHome(page: Page) {
        await page.goto(process.env.BASE_URL!)
    }
    static async gotoCheckout(page: Page) {
        await page.goto(process.env.BASE_URL! + '/view_cart')
    }
}