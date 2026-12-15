import { test, expect } from '@playwright/test';

test('DELETE - Delete user details', async ({ request }) => {

    const response = await request.delete('/users/1');

    // Validate status code
    expect(response.status()).toBe(200);

    // Get response body
    const responseBody = await response.json();

    // Validate empty response
    expect(responseBody).toEqual({});

    console.log('Response after delete:', responseBody);

});