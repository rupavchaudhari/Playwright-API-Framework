
import { test, expect } from '@playwright/test';

test('PUT - Update user details', async ({ request }) => {

    const response = await request.put('/users/1',{
        data:{
                "id": 1,
                "title": "foo",
                "body": "bar",
                "userId": 1
            }
    });

    // Validate status code
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');

    // Get response body
    const responseBody = await response.json();
    expect(responseBody.title).toEqual("foo");
    expect(responseBody).toMatchObject({
            "id": 1,
            "title": "foo",
            "body": "bar",
            "userId": 1
    })
});
