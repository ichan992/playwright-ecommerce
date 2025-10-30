
import { BrandPage } from "@pages/homepage/brandPage";

import test, { expect } from "@playwright/test";

test.describe('homepage branding', () => {

    test.beforeEach(async ({ page }) => {
        const brandPage = new BrandPage(page);
        await brandPage.goto()

    })

    test("verify brand redirect", async ({ page }) => {
        const brandPage = new BrandPage(page);

        //get first entry
        const firstBrand = (await brandPage.getBrand(0)).locator('a')
        const getHref = await firstBrand.getAttribute('href');

        await firstBrand.click()

        await expect(page).toHaveURL(`${process.env.BASE_URL}${getHref}`)

    });




})
