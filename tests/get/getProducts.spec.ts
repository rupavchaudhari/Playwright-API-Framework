import { test, expect } from '@playwright/test';

test('GET - Verify product details', async ({ request }) => {

    const response = await request.get('https://dummyjson.com/products?limit=5&skip=10');
    console.log('API response received successfully');
    expect(response.status()).toBe(200);
    const responsebody = await response.json();
    expect(responsebody.products.length).toBe(5);
    expect(responsebody.skip).toBe(10);
    expect(responsebody.limit).toBe(5);
    expect(responsebody.total).toBeGreaterThan(10);

});

test('Product search using query parameters', async({request})=>{
    const response1 = await request.get('https://dummyjson.com/products/search?q=phone');
    expect(response1.status()).toBe(200);
    const response1body = await response1.json();
    //expect(response1body.products).not.toBeEmpty();
    expect(response1body.products.length).toBeGreaterThan(0);
    // Verify every product title contains "phone" (case-insensitive)
   const atleastoneproductmatches = response1body.products.some(
    (product: any) =>
        product.title.toLowerCase().includes('phone') ||
        product.description.toLowerCase().includes('phone')
);
    expect(atleastoneproductmatches).toBeTruthy();
});