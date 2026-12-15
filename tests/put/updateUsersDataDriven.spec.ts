import {test,expect} from '@playwright/test';
import updateuserdata from '../../test-data/updateUsers.json';

for(const user of updateuserdata){

test(`PUT - Update user using data driven approach ${user.id}`, async({request})=>{
    const response = await request.put(`/users/${user.id}`,{
        data:user
    });
    expect(response.status()).toBe(200);
    const responsebody = await response.json();
    // Dynamic validations
    expect(responsebody.id).toBe(user.id);
    expect(responsebody.name).toBe(user.name);
    expect(responsebody.username).toBe(user.username);
    expect(responsebody.email).toBe(user.email);
          
    // Validate response contains ID
    expect(responsebody.id).toBeDefined();

});
}