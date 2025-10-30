import { test, expect } from '@playwright/test';
import { apiList, BrandsInterface, ProductInterface } from 'tests/helpers/helpers';

test('get product list - get request', async ({ request }) => {
    const response = await request.get(apiList.getProductList);
    const data = await response.json()

    expect(data.responseCode).toBe(200)
    expect(data).toHaveProperty('products')
    expect(data.products.length).toBeGreaterThan(0)
    expect(response.ok()).toBeTruthy();
    data.products.forEach((apiProduct: ProductInterface) => {
        const { brand, category, id, name, price } = apiProduct;
        const { usertype: { usertype }, category: categoryName } = category;

        // ✅ Check that all main fields exist
        expect(apiProduct).toHaveProperty('id');
        expect(apiProduct).toHaveProperty('name');
        expect(apiProduct).toHaveProperty('price');
        expect(apiProduct).toHaveProperty('brand');
        expect(apiProduct).toHaveProperty('category');
        expect(apiProduct.category).toHaveProperty('usertype')
        expect(apiProduct.category.usertype).toHaveProperty('usertype')
        expect(apiProduct.category).toHaveProperty('category')


        expect(typeof id).toBe('number');
        expect(typeof name).toBe('string');
        expect(typeof price).toBe('string');
        expect(typeof brand).toBe('string');

        expect(typeof usertype).toBe('string');
        expect(typeof categoryName).toBe('string');

    });
});


test('get product list - post request', async ({ request }) => {
    const response = await request.post(apiList.getProductList);
    const data = await response.json()

    expect(data.responseCode).toBe(405)
});

test('get all brand list - get request', async ({ request }) => {
    const response = await request.get(apiList.getBrandList);
    const data = await response.json()

    expect(data.responseCode).toBe(200)
    expect(data).toHaveProperty('brands')
    expect(data).toHaveProperty('responseCode')
    expect(data.brands.length).toBeGreaterThan(0)
    expect(response.ok()).toBeTruthy();
    data.brands.forEach((brandResults: BrandsInterface) => {
        const { id, brand } = brandResults;


        // ✅ Check that all main fields exist
        expect(brandResults).toHaveProperty('id');
        expect(brandResults).toHaveProperty('brand');

        expect(typeof id).toBe('number');
        expect(typeof brand).toBe('string');
    });
});

test('get all brand list - PUT request', async ({ request }) => {
    const response = await request.put(apiList.getBrandList);
    const data = await response.json()

    expect(data.responseCode).toBe(405)
});

test('search product - POST request - valid params', async ({ request }) => {
    const searchTerm = 'top'

    const response = await request.post(apiList.searchProduct, {
        form: {
            search_product: searchTerm
        }
    });
    const data = await response.json()

    expect(data.responseCode).toBe(200)
    expect(data).toHaveProperty('products')
    expect(data.products.length).toBeGreaterThan(0)
    expect(response.ok()).toBeTruthy();
    data.products.forEach((apiProduct: ProductInterface) => {
        const { brand, category, id, name, price } = apiProduct;
        const { usertype: { usertype }, category: categoryName } = category;

        // ✅ Check that all main fields exist
        expect(apiProduct).toHaveProperty('id');
        expect(apiProduct).toHaveProperty('name');
        expect(apiProduct).toHaveProperty('price');
        expect(apiProduct).toHaveProperty('brand');
        expect(apiProduct).toHaveProperty('category');
        expect(apiProduct.category).toHaveProperty('usertype')
        expect(apiProduct.category.usertype).toHaveProperty('usertype')
        expect(apiProduct.category).toHaveProperty('category')


        expect(typeof id).toBe('number');
        expect(typeof name).toBe('string');
        expect(typeof price).toBe('string');
        expect(typeof brand).toBe('string');

        expect(typeof usertype).toBe('string');
        expect(typeof categoryName).toBe('string');

    });
});
test('search product - POST request - no item found', async ({ request }) => {
    const searchTerm = 'yeqyoueqyhuoeqhoyeqyqeweutwetuwe'

    const response = await request.post(apiList.searchProduct, {
        form: {
            search_product: searchTerm
        }
    });
    const data = await response.json()

    expect(data.responseCode).toBe(200)
    expect(data).toHaveProperty('products')
    expect(data.products.length).toBe(0)
    expect(response.ok()).toBeTruthy();

});
test('search product - POST request - without parameter', async ({ request }) => {
    const response = await request.post(apiList.searchProduct, {
        form: {
            //remove searchparam
            //  search_product: top
        }
    });
    const data = await response.json()
    expect(data.responseCode).toBe(400)

    expect(response.ok()).toBeTruthy();
});
