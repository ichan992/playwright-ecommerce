
import { ProductDetail } from "@pages/productdetail/productDetail";
import test, { expect } from "@playwright/test";
test.describe('product details', () => {

    test.beforeEach(async ({ page }) => {
        const productDetail = new ProductDetail(page);
        await productDetail.goto()
    })
    test('verify product detail view', async ({ page }) => {

        await expect(page.getByText('Add to cart')).toBeVisible()
        await expect(page.getByText('WRITE YOUR REVIEW')).toBeVisible()
    })
    test(' verify increase quantity', async ({ page }) => {
        const productDetail = new ProductDetail(page);
        await productDetail.addQuantity()
        const quantity = await productDetail.getQuantity()
        expect(quantity).toBe('2')
    })
    test('verify decrease quantity - quantity set to minimum amount', async ({ page }) => {
        const productDetail = new ProductDetail(page);
        //add 2 quantity
        //decrease quantity even if quantity is set to 1
        await productDetail.decreaseQuantity()
        const quantity = await productDetail.getQuantity()

        //expect quantity to be still equal to 1(no negative values)
        expect(quantity).toBe('1')
    })
    test('verify decrease quantity', async ({ page }) => {
        const productDetail = new ProductDetail(page);
        //add 2 quantity
        await productDetail.addQuantity()
        await productDetail.addQuantity()


        const quantity = await productDetail.getQuantity()
        expect(quantity).toBe('3')
        
    })
    test('verify add to cart', async ({ page }) => {
        const productDetail = new ProductDetail(page);
        //add 2 quantity
        await productDetail.addQuantity()
        await productDetail.addToCartButton.click()
        await expect(page.getByText('Added!')).toBeVisible()
    })
    test('verify add review', async ({ page }) => {
        const productDetail = new ProductDetail(page);
        await productDetail.fillReviewDetails('Mark', 'marktest1@gmail.com', 'review test1')
        await productDetail.reviewSubmit.click()
        await expect(page.getByText('Thank you for your review.')).toBeVisible()
    })
    
})
