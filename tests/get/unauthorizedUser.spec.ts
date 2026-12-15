import { test, expect } from '@playwright/test';
test('Get - Login without access token',async({request})=>{

    const response = await request.get('https://dummyjson.com/auth/me');
    console.log('Response status: ', response.status());
    expect(response.status()).toBe(401);
    console.log('status text: ',response.statusText());
    console.log('Body: ', await response.text());
});

test('GET - Access protected API with invalid token',async({request})=>{
        const response1 = await request.get('https://dummyjson.com/auth/me',{
            headers:{
                Authorization: 'Bearer invalid_token'
            }
        });
        console.log(response1.status());
        expect(response1.status()).toBe(401);


});