
import { test, expect } from '@playwright/test';

test('POST - Create user details', async ({ request }) => {

    const response = await request.post('/users',{
        data:{
            name: 'John',
            username: 'Brot',
            email: 'john@brot.biz',
        }
    });

    // Validate status code
    expect(response.status()).toBe(201);

    // Get response body
    const responseBody = await response.json();

    // Validate response data
    expect(responseBody.name).toBe('John');
    expect(responseBody.username).toBe('Brot');
    expect(responseBody.id).toBeTruthy();
    expect(responseBody.id).toBeTruthy();
    expect(responseBody.id).toEqual(expect.any(Number));

    console.log('API response received successfully');
});
