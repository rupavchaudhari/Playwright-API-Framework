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

    const token = responseBody.accessToken;

    const getresponse = await request.get('https://dummyjson.com/auth/me',{
        headers:{
            Authorization: `Bearer ${token}`
        }
        });
    expect(getresponse.status()).toBe(200);
    const getresponsebody = await getresponse.json();
    console.log('GET response received successfully');
    expect(getresponsebody.username).toBe('emilys');

});