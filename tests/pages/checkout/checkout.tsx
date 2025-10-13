
import { RegisterPage } from '@pages/register/RegisterPage'
import { Locator, Page } from '@playwright/test'
import { AccountInformationType, AddressInformationType, generateRandomEmail } from 'tests/helpers/helpers'


export class CheckoutPage {
    readonly page: Page
    readonly checkoutButton: Locator
    // readonly productsPageShortCutLink: Locator
    readonly placeOrderButton: Locator
    readonly checkoutCommentField: Locator
    //payment details
    readonly nameCardField: Locator
    readonly cardNumberField: Locator
    readonly cvcField: Locator
    readonly expirationField: Locator
    readonly yearField: Locator
    readonly confirmOrderButton: Locator
    constructor(page: Page) {
        this.page = page
        this.checkoutButton = page.getByText('Proceed To Checkout')
        // this.productsPageShortCutLink = page.locator('a:has-text("here")')
        this.placeOrderButton = page.getByText('Place Order');
        this.checkoutCommentField = page.locator('#ordermsg')

        //payment details
        this.nameCardField = page.locator('[name ="name_on_card"]')
        this.cardNumberField = page.locator('[name ="card-number"]')
        this.cvcField = page.locator('[name ="cvc"]')
        this.expirationField = page.locator('[name ="expiry_month"]')
        this.yearField = page.locator('[name ="expiry_year"]')
        this.confirmOrderButton = page.getByText('Pay and Confirm Order')
    }
    async goto() {
        return await this.page.goto(process.env.BASE_URL! + '/view_cart')
    }
    async fillCommentField(msg: string) {
        await this.checkoutCommentField.fill(msg);
    }
    async registerAndLogin(page: Page) {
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
        await this.page.goto(`${process.env.BASE_URL!}/login`)
        const registerPage = new RegisterPage(page);
        await registerPage.firstStepRegister(generateRandomEmail(), '1234')
        // Enter Account Information
        await registerPage.fillAccountInformation(account)
        // Address Information
        await registerPage.fillAddressInformation(addressInformation)
        await registerPage.submitButton.click()
        await registerPage.continueButton.click();
    }

}