import { Locator, Page } from '@playwright/test'

export class CategoryPage {
    readonly page: Page
    readonly categoryContainer : Locator
    constructor(page: Page) {
        this.page = page
        this.categoryContainer = page.locator('.panel-group.category-products')
    }

    async goto() {
        await this.page.goto(process.env.BASE_URL!)
    }
    async getCategory(number : number) {
       return this.categoryContainer.nth(number)
    }
    async getCategoryLinkContainer(locator : Locator,nth : number){
        return locator.locator('.panel .panel-heading a').nth(nth);
    }
    async getCategoryIcon(locator : Locator){

    }
    async getHref (locator : Locator) {
        return  locator.getAttribute('href');
    }

}