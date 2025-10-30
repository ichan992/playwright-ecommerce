import { FeaturesProductsPage } from "@pages/homepage/featuresPage";
import test, { expect } from "@playwright/test";
test.describe('homepage -> Features Items verify', () => {

    test.beforeEach(async ({ page }) => {
        const FeaturePage = new FeaturesProductsPage(page);
        await FeaturePage.goto()

    })

    test('verify add to cart', async ({ page }) => {
        const FeaturePage = new FeaturesProductsPage(page);
        const overlay = FeaturePage.getProductHoverOverlay(0); // should return `.product-overlay`
        const product = await FeaturePage.getProduct(0);
        const getAddToCartModalLink = FeaturePage.getModalAddToCart(0);
        const cartModal = FeaturePage.getCartModal(0);
        // Before hover → overlay collapsed
        await expect(overlay).toHaveCSS('height', '0px');

        //modal not showing at first
        await expect(cartModal).toHaveClass('modal fade')
        // Hover → overlay expands
        await product.hover();

        //add to cart
        await getAddToCartModalLink.click()

        //modal is showing after add to cart
        await expect(cartModal).toHaveClass('modal show')
    })
    test('verify hover modal slides in', async ({ page }) => {
        const FeaturePage = new FeaturesProductsPage(page);
        const overlay = FeaturePage.getProductHoverOverlay(0); // should return `.product-overlay`

        const product = await FeaturePage.getProduct(0);

        // Before hover → overlay collapsed
        await expect(overlay).toHaveCSS('height', '0px');

        // Hover → overlay expands
        await product.hover();
        await expect(overlay).not.toHaveCSS('height', '0px');

    });
    test("verify product redirect", async ({ page }) => {
        const FeaturePage = new FeaturesProductsPage(page);
        const getProductFooterLink = FeaturePage.productFooterLink.nth(0);
        const getHrefOfProduct = await FeaturePage.getHref(0);

        await getProductFooterLink.click()
        await expect(page).toHaveURL(`${process.env.BASE_URL}${getHrefOfProduct}`)
    });

})
