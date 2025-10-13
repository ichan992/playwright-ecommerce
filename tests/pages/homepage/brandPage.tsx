import { Locator, Page } from '@playwright/test'

export class BrandPage {
    readonly page: Page
    readonly brandContainer : Locator
    constructor(page: Page) {
        this.page = page
        this.brandContainer = page.locator('.brands-name')
    }

    async goto() {
        await this.page.goto(process.env.BASE_URL!)
    }
    async getBrand(number : number) {
       return this.brandContainer.locator('li').nth(number)
    }


}