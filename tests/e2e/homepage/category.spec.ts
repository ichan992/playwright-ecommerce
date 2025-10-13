
import { CategoryPage } from "@pages/homepage/categoryPage";
import test, { expect } from "@playwright/test";

test.describe('homepage category', () => {

    test.beforeEach(async ({ page }) => {
        const categorypage = new CategoryPage(page);
        await categorypage.goto()

    })

    test("verify category accordion expands", async ({ page }) => {
        const categorypage = new CategoryPage(page);

        // Get the first category panel
        const category = await categorypage.getCategory(0)
        const firstElement = await categorypage.getCategoryLinkContainer(category, 0)
        const firstElementhref = await categorypage.getHref(firstElement)
        const panel = category.locator(`${firstElementhref}`)

        await expect(category).toBeVisible();

        await firstElement.click()

        await expect(panel).toHaveClass('panel-collapse in')
        await expect(panel).toBeVisible();

    });
    test('verify category accordion closes', async ({ page }) => {
        const categorypage = new CategoryPage(page);

        // Get the first category panel
        const category = await categorypage.getCategory(0)
        const firstElement = await categorypage.getCategoryLinkContainer(category, 0)
        const firstElementhref = await categorypage.getHref(firstElement)
        const panel = category.locator(`${firstElementhref}`)

        await expect(category).toBeVisible();

        await firstElement.click()
        await expect(panel).toBeVisible();
        await expect(panel).toHaveClass('panel-collapse in')


        //click again to close
        await firstElement.click()
        await expect(panel).not.toBeVisible();
        await page.waitForTimeout(500);
        await expect(panel).toHaveClass("panel-collapse collapse")
    })


    test('verify category accordion open using the icon', async ({ page }) => {
        const categorypage = new CategoryPage(page);

        // Get the first category panel
        const category = await categorypage.getCategory(0)

        const firstLink = (await categorypage.getCategoryLinkContainer(category, 0))
        const iconButton = firstLink.locator('span')
        const firstElementhref = await categorypage.getHref(firstLink)
        const panel = category.locator(`${firstElementhref}`)

        await expect(category).toBeVisible();

        await iconButton.click()
        await expect(panel).toBeVisible();
        await expect(panel).toHaveClass('panel-collapse in')
    })

    test('verify category accordion closes using the icon', async ({ page }) => {
        const categorypage = new CategoryPage(page);

        // Get the first category panel
        const category = await categorypage.getCategory(0)

        const firstLink = (await categorypage.getCategoryLinkContainer(category, 0))
        const iconButton = firstLink.locator('span')
        const firstElementhref = await categorypage.getHref(firstLink)
        const panel = category.locator(`${firstElementhref}`)

        await expect(category).toBeVisible();

        await iconButton.click()

        await expect(panel).toHaveClass('panel-collapse in')

        //click again to close
        await iconButton.click()
        await expect(panel).not.toBeVisible();
        await expect(panel).toHaveClass("panel-collapse collapse")
    })

    test('verify category link function', async ({ page }) => {
        const categorypage = new CategoryPage(page);

        // Get the first category panel
        const category = await categorypage.getCategory(0)
        const firstElement = await categorypage.getCategoryLinkContainer(category, 0)
        const firstElementhref = await categorypage.getHref(firstElement)
        const panel = category.locator(`${firstElementhref}`)


        await expect(category).toBeVisible();

        await firstElement.click()
        const getFirstLink = panel.locator('.panel-body li a').first()
        const getLinkHref = await getFirstLink.getAttribute('href')

        await getFirstLink.click()

        await expect(page).toHaveURL(`${process.env.BASE_URL}${getLinkHref}`)



    })




})
