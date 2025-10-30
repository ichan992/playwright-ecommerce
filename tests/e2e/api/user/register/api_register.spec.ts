import test, { expect } from "@playwright/test";
import { apiList, generateRandomEmail } from "tests/helpers/helpers";


test('register - valid', async ({ request }) => {
    const user = {
        "name": "yteuetu",
        "email": generateRandomEmail(),
        "password": "yrwyrw",
        "title": "Mr",
        "birth_date": 14,
        "birth_month": 2,
        "birth_year": 1992,
        "firstname": "yrw",
        "lastname": "wry",
        "company": "ywr",
        "address1": "ywr",
        "address2": "wry",
        "country": "Singapore",
        "zipcode": "4102",
        "state": "yrw",
        "city": "ywr",
        "mobile_number": "5426246"
    }
    const response = await request.post(apiList.register, {
        form: user
    });
   
    const data = await response.json()
    expect(data.responseCode).toBe(201)
    expect(data.message).toBe("User created!")
})