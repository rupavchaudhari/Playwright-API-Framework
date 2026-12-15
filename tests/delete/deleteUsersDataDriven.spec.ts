import {test,expect} from '@playwright/test';
import user from '../../test-data/users.json';

for(const userdata of user)
{
    test(`DELETE - user details using data driven approach ${userdata.id}`, async({request})=>
    {
            const response = await request.delete(`/users/${userdata.id}`);
            expect(response.status()).toBe(200);   
            const responsebody = await response.json();
            expect(responsebody).toEqual({});
    });
}