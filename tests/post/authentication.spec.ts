import { test, expect } from '@playwright/test';

test('POST - Login and generate access token', async ({ request }) => {

    const response = await request.post('https://dummyjson.com/auth/login', {
        data: {
            username: 'emilys',
            password: 'emilyspass'
        }
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.username).toBe('emilys');
    expect(responseBody.accessToken).toBeTruthy();

console.log('Access token generated successfully');
});

test('Login with an incorrect password', async({request})=>{

    const response1 = await request.post('https://dummyjson.com/auth/login',{
        data:{
            username: 'emilys',
            password: 'invalid password'
        }
    })

    expect(response1.status()).toBe(400);
    const responsebody1 = await response1.json();
    console.log('API response validated successfully');
    // Verify login failure message
    expect(responsebody1.message).toBeTruthy();

    // Verify access token is not returned
    expect(responsebody1.accessToken).toBeUndefined();
});