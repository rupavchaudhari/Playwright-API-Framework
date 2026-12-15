import {test,expect} from '@playwright/test';

test('Partial update user details',async({request})=>{

    const response = await request.patch('/users/1',{
        data:
        {
            "title": "Updated Title"
        }
    })
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody.title).toEqual("Updated Title");

});