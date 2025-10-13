import { Locator, Page } from '@playwright/test'
export class LoginPage {
    readonly page: Page

    readonly loginEmail: Locator
    readonly loginPassword: Locator
    readonly loginSubmit : Locator
    readonly errorMessage : Locator
    constructor(page: Page) {
        this.page = page
        this.loginEmail =  page.locator('[data-qa="login-email"]')
        this.loginPassword = page.getByPlaceholder('Password')
        this.loginSubmit = page.getByRole('button',{name :'Login'})
        this.errorMessage = page.getByText("Your email or password is incorrect!")
    }

    async goto() {
        return await this.page.goto(process.env.BASE_URL! + '/login')
    }
    async fillEmail(email: string) {
        return this.loginEmail.fill(email)
    }
    async fillPassword(password: string) {
        return this.loginPassword.fill(password)
    }


}