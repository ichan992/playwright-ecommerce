import test, { expect } from "@playwright/test";
import { apiList } from "tests/helpers/helpers";


test('user update - valid', async ({ request }) => {

    const user = {
        "name": "yteuetu",
        "email": 'vidal_test_1234@gmail.com',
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
    const response = await request.put(apiList.updateAccount, {
        form: user
    });

    const data = await response.json()
    console.log(data)
    expect(data.responseCode).toBe(200)
    expect(data.message).toBe("User updated!")
})
test('user update - invalid password ', async ({ request }) => {

    //wrong password
    const user = {
        "name": "yteuetu",
        "email": 'vidal_test_1234@gmail.com',
        "password": "12345",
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
    const response = await request.put(apiList.updateAccount, {
        form: user
    });

    const data = await response.json()
    
    expect(data.responseCode).toBe(404)
    expect(data.message).toBe("Account not found!")
})