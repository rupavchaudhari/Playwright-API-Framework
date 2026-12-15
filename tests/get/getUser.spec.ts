
import { test, expect } from '@playwright/test';

test('GET - Verify user details', async ({ request }) => {

    const response = await request.get('/users/1');

    // Validate status code
    expect(response.status()).toBe(200);

    // Get response body
    const responseBody = await response.json();

    // Validate response data
    expect(responseBody.id).toBe(1);
    expect(responseBody.name).toBe('Leanne Graham');
    expect(responseBody.username).toBe('Bret');

    console.log('API response received successfully');
});
