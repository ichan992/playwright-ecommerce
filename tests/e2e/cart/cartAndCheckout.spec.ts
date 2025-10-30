import { CartDetails } from "@pages/cart/cart";
import test, { expect, Page } from "@playwright/test";
import { Global } from "tests/helpers/global";


test.describe.configure({ mode: 'serial' });

test.describe('cart', () => {
    let page: Page; // shared between tests

    test.beforeAll(async ({ browser }) => {

        const context = await browser.newContext();
        page = await context.newPage();


        //register then login first before proceeding
        const productDetail = new CartDetails(page);
        await productDetail.registerAndLogin(page);
    });

    test('verify empty cart', async () => {
        const productDetail = new CartDetails(page);
        await page.goto(`${process.env.BASE_URL!}/view_cart`);
        await expect(page.getByText('is empty!')).toBeVisible()
        await productDetail.productsPageShortCutLink.first().click()
        await expect(page).toHaveURL(`${process.env.BASE_URL!}/products`)
    })
    test('verify add to cart', async () => {
        await page.goto(`${process.env.BASE_URL!}/products`);
        const addToCart = (await Global.addToCart(1, page)).first();
        await addToCart.click();
        await expect(page.getByText('Added!')).toBeVisible(({ timeout: 7000 }));
    });

    test('verify remove item', async () => {
        // Same page, same session as previous test
        const productDetail = new CartDetails(page);
        await page.goto(`${process.env.BASE_URL!}/view_cart`);
        await expect(page.getByText('Blue Top')).toBeVisible();
        await productDetail.removeItem(1);
        await expect(page.getByText('is empty!')).toBeVisible()

    });
    test('reinsert cartItem', async () => {
        await page.goto(`${process.env.BASE_URL!}/products`)
        const addToCart = (await Global.addToCart(1, page)).first();
        await addToCart.click();
        await expect(page.getByText('Added!')).toBeVisible();
    });


    test('verify cart items in cart', async () => {
        // Same page, same session as previous test
        await page.goto(`${process.env.BASE_URL!}/view_cart`);
        await expect(page.getByText('Blue Top')).toBeVisible();
    });


    test('verify proceed to checkout', async () => {
        // Same page, same session as previous test
        const productDetail = new CartDetails(page);
        await page.goto(`${process.env.BASE_URL!}/view_cart`);
        await expect(page.getByText('Blue Top')).toBeVisible();
        await productDetail.checkoutButton.click()
        await expect(page).toHaveURL(`${process.env.BASE_URL!}/checkout`)
    });

    test('checkout', async () => {
        const information = {
            name: 'Mark',
            cvv: '244',
            cardNumber: '368913861386',
            month: '12',
            year: '2026',
            comment: 'good item',
        };

        const productDetail = new CartDetails(page);
        await page.goto(`${process.env.BASE_URL!}/view_cart`);

        await productDetail.checkoutButton.click();
        await expect(page).toHaveURL(`${process.env.BASE_URL!}/checkout`);

        await productDetail.orderConfirmation(information.comment);
        await expect(page).toHaveURL(`${process.env.BASE_URL!}/payment`);

        // Fill payment details
        await productDetail.fillCardInformation(information);
        await productDetail.confirmOrderButton.click();
        // ✅ Click confirm order and wait for redirect to /payment_done/...
        await page.waitForURL('**/payment_done/**', { timeout: 10000 });

        // ✅ Confirm success message
        await expect(page.getByText('Congratulations! Your order has been confirmed!')).toBeVisible();
    });

    test.afterAll(async () => {
        await page.close();
    });
});