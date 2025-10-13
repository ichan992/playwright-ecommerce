import { Locator, Page } from '@playwright/test'
import { Global } from 'tests/helpers/global'
import { AccountInformationType, AddressInformationType, Country, generateRandomEmail, Month } from 'tests/helpers/helpers'



export class RegisterPage {
    readonly page: Page

    readonly registerName: Locator
    readonly registerEmail: Locator
    readonly RegisterSubmit: Locator
    readonly errorMessage: Locator
    readonly title: Locator
    readonly name: Locator
    readonly email: Locator
    readonly password: Locator
    readonly birthDate: Locator
    readonly birthMonth: Locator
    readonly birthYear: Locator
    readonly newsLetter: Locator
    readonly offer: Locator
    readonly firstName: Locator
    readonly lastName: Locator
    readonly company: Locator
    readonly address1: Locator
    readonly address2: Locator
    readonly country: Locator
    readonly state: Locator
    readonly city: Locator
    readonly zipCode: Locator
    readonly mobileNumber: Locator
    readonly submitButton: Locator
    readonly continueButton: Locator
    constructor(page: Page) {
        this.page = page
        this.registerEmail = page.locator('[data-qa="signup-email"]')
        this.registerName = page.getByPlaceholder('Name')
        this.RegisterSubmit = page.getByRole('button', { name: 'Signup' })
        this.errorMessage = page.getByText("Email Address already exist!")
        //Account Information
        this.title = page.locator('.radio-inline')
        this.name = page.locator('#name')
        this.email = page.locator('#email')
        this.password = page.locator('#password')
        this.birthDate = page.locator('#days')
        this.birthMonth = page.locator('#months')
        this.birthYear = page.locator('#years')
        this.newsLetter = page.locator("#uniform-newsletter")
        this.offer = page.locator("#uniform-optin")
        //Address Information
        this.firstName = page.locator("#first_name");
        this.lastName = page.locator("#last_name");
        this.company = page.locator("#company")
        this.address1 = page.locator("#address1")
        this.address2 = page.locator("#address2")
        this.country = page.locator("#country")
        this.state = page.locator("#state")
        this.city = page.locator("#city")
        this.zipCode = page.locator("#zipcode")
        this.mobileNumber = page.locator('#mobile_number')
        this.submitButton = page.getByRole('button').getByText('Create Account')
        this.continueButton = page.getByRole('link').getByText('Continue')
        //
    }

    async goto() {
        return await this.page.goto(process.env.BASE_URL! + '/signup')
    }
    async fillEmail(email: string) {
        return this.registerEmail.fill(email)
    }
    async fillName(name: string) {
        return this.registerName.fill(name)
    }
    async firstStepRegister(email: string, name: string) {
        await this.fillEmail(email)
        await this.fillName(name)
        await this.RegisterSubmit.click()
    }

    async fillAccountInformation(account: AccountInformationType) {
        const { name, newsLetter, title, password, year, day, month, offer } = account
        await this.title.nth(title).click()
        await this.name.fill(name)
        await this.password.fill(password)
        await this.birthDate.selectOption(day)
        await this.birthMonth.selectOption(month)
        await this.birthYear.selectOption(year)
        if (newsLetter) {
            await this.newsLetter.click()
        }
        if (offer) {
            await this.offer.click()
        }
    }
    async fillAddressInformation(addressInfo: AddressInformationType) {
        const { firstname, lastname, company, address, address2, country, state, city, zipcode, mobilenum } = addressInfo;
        await this.firstName.fill(firstname);
        await this.lastName.fill(lastname);
        await this.company.fill(company);
        await this.address1.fill(address);
        await this.address2.fill(address2);

        // Country is a <select>
        await this.country.selectOption(country);

        await this.state.fill(state);
        await this.city.fill(city);
        await this.zipCode.fill(zipcode);
        await this.mobileNumber.fill(mobilenum);
    }

}