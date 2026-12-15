import {test,expect} from '@playwright/test';
import users from '../../test-data/createUsers.json';

for(const user of users) {

    test(`POST - Create user using datadriven approach ${user.name}`, async ({request}) =>{
        const resonse = await request.post(`/users`,{
            data:user
    });

        expect(resonse.status()).toBe(201);
        
        const responseBody = await resonse.json();

        expect(responseBody.name).toBe(user.name);
        expect(responseBody.username).toBe(user.username);
        expect(responseBody.email).toBe(user.email);
        expect(responseBody.id).toEqual(expect.any(Number));


});
}