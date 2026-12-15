import {test,expect} from '@playwright/test';
import users from '../../test-data/patchUsers.json';

for(const user of users){

test(`Patch - Partial update user details using data driven approach ${user.id}`, async({request})=>{
    const response  = await request.patch(`/users/${user.id}`,{
        data: user
    });
    expect(response.status()).toBe(200);
    const responsebody = await response.json();
    expect(responsebody.id).toBe(user.id);
    expect(responsebody.title).toBe(user.title);



});
}