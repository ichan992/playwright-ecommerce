import { RegisterPage } from '@pages/register/RegisterPage'
import { Locator, Page } from '@playwright/test'
import { Global } from 'tests/helpers/global'
import { AccountInformationType, AddressInformationType, generateRandomEmail } from 'tests/helpers/helpers'

type informationType = {
    name: string
    comment: string
    cardNumber: string
    month: string
    cvv: string
    year: string
}
export class CartDetails {
    readonly page: Page

    readonly checkoutButton: Locator
    readonly productsPageShortCutLink: Locator
    readonly placeOrderButton: Locator
    readonly checkoutCommentField: Locator
    //payment details
    readonly nameCardField: Locator
    readonly cardNumberField: Locator
    readonly cvcField: Locator
    readonly monthField: Locator
    readonly yearField: Locator
    readonly confirmOrderButton: Locator
    constructor(page: Page) {
        this.page = page

        this.productsPageShortCutLink = page.locator('a:has-text("here")')
        this.checkoutButton = page.locator('a:has-text("Proceed To Checkout")')
        // readonly productsPageShortCutLink: Locator

        this.placeOrderButton = page.locator('a:has-text("Place Order")')

        this.checkoutCommentField = page.locator('[name ="message"]')

        //payment details
        this.nameCardField = page.locator('[name ="name_on_card"]')
        this.cardNumberField = page.locator('[name ="card_number"]')
        this.cvcField = page.locator('[name ="cvc"]')
        this.monthField = page.locator('[name ="expiry_month"]')
        this.yearField = page.locator('[name ="expiry_year"]')

        this.confirmOrderButton = page.getByText('Pay and Confirm Order')
    }
    async goto() {
        return await this.page.goto(process.env.BASE_URL! + '/login')
    }
    async fillCommentField(msg: string | null) {
        await this.checkoutCommentField.fill(msg ?? '');
    }
    async fillCardInformation(information: informationType) {
        const { cardNumber, cvv, month, name, year } = information
        await this.nameCardField.fill(name)
        await this.cardNumberField.fill(cardNumber)
        await this.cvcField.fill(cvv)
        await this.monthField.fill(month)
        await this.yearField.fill(year)
    }
    async removeItem(id: number) {
        return this.page.locator(`a.cart_quantity_delete[data-product-id="${id}"]`).click();
    }
    async orderConfirmation(comment: string) {
        await this.fillCommentField(comment);
        // go to payments
        await this.placeOrderButton.click()
    }
    async payment(information: informationType) {
        const { cardNumber, comment, cvv, month, year } = information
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