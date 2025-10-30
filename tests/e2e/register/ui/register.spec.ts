
import { RegisterPage } from "@pages/register/RegisterPage";
import test, { expect } from "@playwright/test";
import { Global } from "tests/helpers/global";
import { AccountInformationType, AddressInformationType, generateRandomEmail } from "tests/helpers/helpers";

test.describe('verify register', () => {

    test.beforeEach(async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.goto()

    })
    test('verify register first step', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.firstStepRegister(generateRandomEmail(), '12354')
        await expect(page).toHaveURL(process.env.BASE_URL + '/signup')
        await expect(page.getByText('Enter Account Information')).toBeVisible()
        // click submit
    })
    test('register first step - no email', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        const emailInput = registerPage.registerEmail
        await registerPage.firstStepRegister('', '12354')
        const emailValidationmessage = await Global.getValidationMessage(emailInput);

        expect(emailValidationmessage.length).toBeGreaterThan(0);
    })
    test('register first step - invalid email', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        const emailInput = registerPage.registerEmail
        await registerPage.firstStepRegister('tqetqet', '12354')
        const emailValidationmessage = await Global.getValidationMessage(emailInput);

        expect(emailValidationmessage.length).toBeGreaterThan(0);
    })
    test('register first step - no password', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        const nameInput = registerPage.registerName

        //empty password but has valid email
        await registerPage.firstStepRegister(generateRandomEmail(), '')
        const nameValidationmessage = await Global.getValidationMessage(nameInput);
        expect(nameValidationmessage.length).toBeGreaterThan(0);
    })

    test('account register', async ({ page }) => {
        const account: AccountInformationType = {
            title: 0,
            name: "Test 1",
            password: '1234',
            day: '2',
            month: 'May',
            year: '2000',
            newsLetter: false,
            offer: false
        }
        const addressInformation: AddressInformationType = {
            firstname: 'Test Account',
            lastname: "Account",
            mobilenum: "06289468246",
            state: 'Pasay',
            zipcode: '4102',
            address: 'test1',
            address2: 'test2',
            city: "Secret",
            company: "Manila Zoo",
            country: "United States",

        }
        const registerPage = new RegisterPage(page);
        await registerPage.firstStepRegister(generateRandomEmail(), '1234')

        await expect(page).toHaveURL(process.env.BASE_URL + '/signup')
        await expect(page.getByText('Enter Account Information')).toBeVisible()
        // Enter Account Information
        await registerPage.fillAccountInformation(account)

        // Address Information
        await registerPage.fillAddressInformation(addressInformation)

        //
        // click submit
        await registerPage.submitButton.click()
        await expect(page).toHaveURL(`${process.env.BASE_URL}/account_created`)
        await expect(page.getByText('Account Created!')).toBeVisible()

        //go to home page
        await registerPage.continueButton.click()
        await expect(page.getByText('Logged in as')).toBeVisible();
        //expect user to be logged in
    })

})
