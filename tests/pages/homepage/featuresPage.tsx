import { Locator, Page } from '@playwright/test'
import { Global } from 'tests/helpers/global'
export class FeaturesProductsPage {
    readonly page: Page
    readonly allProductsContainer: Locator
    readonly product: Locator
    readonly productFooter: Locator
    readonly productFooterLink: Locator
    readonly productHoverOverlay: Locator
    readonly cartModal : Locator;
    constructor(page: Page) {
        this.page = page
        this.allProductsContainer = Global.ProductContainer(page)
        this.product = this.allProductsContainer.locator('.product-image-wrapper')
        this.productFooter = Global.ProductFooter(page);
        this.productFooterLink = Global.ProductViewLink(page);
        this.productHoverOverlay = Global.ProductHoverModal(page);
        this.cartModal = Global.CartModal(page);
    }
    getProductHoverOverlay(number: number) {
        return this.productHoverOverlay.nth(number)
    }
    getCartModal (number : number){
        return this.cartModal.nth(number);
    }
    getModalAddToCart(number : number){
        return this.productHoverOverlay.locator('a').nth(number)
    }
    async getProduct(number: number) {
        return this.product.nth(number);
    }
    async getHref(productNumber: number) {
        return await this.productFooterLink.nth(productNumber).getAttribute('href')
    }
    async goto() {
        return this.page.goto(process.env.BASE_URL!)
    }
}