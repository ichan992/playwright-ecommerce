import test, { expect } from "@playwright/test";
import { apiList } from "tests/helpers/helpers";

test('verify login api - valid user', async ( {request } ) => {
 const response = await request.post(apiList.login, {
        form: {
            email : process.env.EMAIL!,
            password : process.env.PASSWORD!
        }
    });
    const data = await response.json()
    expect(data.responseCode).toBe(200)
    expect(data.message).toBe("User exists!")
    
    // expect(response.ok()).toBeTruthy();

})
test('verify login api - missing email', async ( {request } ) => {
 const response = await request.post(apiList.login, {
        form: {
            // email : process.env.EMAIL!,
            password : process.env.PASSWORD!
        }
    });
    const data = await response.json()
    expect(data.responseCode).toBe(400)
    expect(data.message).toBe("Bad request, email or password parameter is missing in POST request.")
    
})
test('verify login api - missing password', async ( {request } ) => {
 const response = await request.post(apiList.login, {
        form: {
            email : process.env.EMAIL!,
            // password : process.env.PASSWORD!
        }
    });
    const data = await response.json()
    expect(data.responseCode).toBe(400)
    expect(data.message).toBe("Bad request, email or password parameter is missing in POST request.")
})
test('verify login api - user doesnt exist', async ( {request } ) => {
 const response = await request.post(apiList.login, {
        form: {
            email : "yrqqwrwqec@gmail.com",
            password : "yer9jyer"
        }
    });
    const data = await response.json()
    expect(data.responseCode).toBe(404)
    expect(data.message).toBe("User not found!")
})