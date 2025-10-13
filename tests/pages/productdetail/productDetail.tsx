import { Locator, Page } from '@playwright/test'

export class ProductDetail {
    readonly page: Page
    readonly reviewsContainer: Locator
    readonly addToCartButton: Locator
    readonly quantityInput: Locator
    readonly nameInput: Locator
    readonly emailInput: Locator
    readonly reviewTextFieldInput: Locator
    readonly reviewSubmit: Locator
    constructor(page: Page) {
        this.page = page
        this.reviewsContainer = page.locator('#reviews')
        this.addToCartButton = page.getByRole('button').getByText('Add to cart')
        this.quantityInput = page.locator("#quantity")
        this.nameInput = page.locator('#name')
        this.emailInput = page.locator('#email')
        this.reviewTextFieldInput = page.getByRole('textbox', { name: 'review' })
        this.reviewSubmit = page.getByRole('button').getByText('Submit')
    }

    async goto() {
        //go to first item
        await this.page.goto(process.env.BASE_URL! + '/product_details/1')
    }
    async getQuantity() {
        return await this.quantityInput.inputValue()
    }
    async addQuantity() {

        return await this.quantityInput.press('ArrowUp')

    }
    async fillReviewDetails(name: string, email: string, review: string) {
        await this.nameInput.fill(name)
        await this.emailInput.fill(email)
        await this.reviewTextFieldInput.fill(review)

    }
    async decreaseQuantity() {
        return await this.quantityInput.press('ArrowDown');
    }


}