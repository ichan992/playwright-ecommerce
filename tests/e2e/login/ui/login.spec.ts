
import { LoginPage } from "@pages/login/LoginPage";
import test, { expect } from "@playwright/test";
import { Global } from "tests/helpers/global";

test.describe('verify Login functionality', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto()

    })
    test('email not filled up', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const submitButton = loginPage.loginSubmit
        const email = loginPage.loginEmail;

        await submitButton.click()
        //fill email

        // message length should be greater than 0 due to validation message differ from browser to browser
        const emailValidationmessage = await Global.getValidationMessage(email);

        expect(emailValidationmessage.length).toBeGreaterThan(0);
        // click submit
    })
    test('invalid email address format', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const submitButton = loginPage.loginSubmit
        const email = loginPage.loginEmail;

        //fill wrong email format
        await loginPage.fillEmail('test')
        //fill password
        await loginPage.fillPassword('12345')
        await submitButton.click()

        //fill email
        // message length should be greater than 0 due to validation message differ from browser to browser
        const emailValidationmessage = await Global.getValidationMessage(email);

        expect(emailValidationmessage.length).toBeGreaterThan(0);
        // click submit
    })
    test('password is empty', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const submitButton = loginPage.loginSubmit
        const passwordInput = loginPage.loginPassword;
        //fill wrong email format
        await loginPage.fillEmail(process.env.EMAIL!);
        await submitButton.click()

        //fill email
        // message length should be greater than 0 due to validation message differ from browser to browser
        const emailValidationmessage = await Global.getValidationMessage(passwordInput);

        expect(emailValidationmessage.length).toBeGreaterThan(0);
        // click submit
    })
    test("verify user login", async ({ page }) => {
        const loginPage = new LoginPage(page);
        const submitButton = loginPage.loginSubmit
        const errorMessage = loginPage.errorMessage
        //fill email
        await loginPage.fillEmail(process.env.EMAIL!)
        // fill password
        await loginPage.fillPassword(process.env.PASSWORD!)

        // click submit
        await submitButton.click()

        //expect to be on home page
        await expect(page).toHaveURL(`${process.env.BASE_URL}`)

        await expect(errorMessage).not.toBeVisible()
        //expect header has text that says Logged in as
        await expect(page.getByText('Logged in as')).toBeVisible();

        //expect header has logout text
        await expect(page.getByText('Logout')).toBeVisible();
    });
    test("invalid user", async ({ page }) => {
        const loginPage = new LoginPage(page);
        const submitButton = loginPage.loginSubmit
        const errorMessage = loginPage.errorMessage
        //fill email
        await loginPage.fillEmail(process.env.EMAIL!)
        // fill password
        await loginPage.fillPassword('randomtext')

        // click submit
        await submitButton.click()

        await expect(errorMessage).toBeVisible()
        //expect to be on home page
        await expect(page).toHaveURL(`${process.env.BASE_URL}/login`)
    });
})
