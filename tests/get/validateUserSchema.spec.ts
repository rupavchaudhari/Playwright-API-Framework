import {test,expect} from '@playwright/test';
import Ajv from 'ajv';
import userschemadata from '../../test-data/userSchema.json';

test('Implement schema validation', async({request})=>{

    const response = await request.get('/users/1');
    expect(response.status()).toBe(200);
    const responsebody = await response.json();
    const ajv = new Ajv();
    const validate = ajv.compile(userschemadata);
    const isvalid = validate(responsebody);
    if (!isvalid) {
        console.log('Schema validation errors:', validate.errors);  
    }
    expect(isvalid).toBe(true);

});

test('AJV negative validation', ()=>{
    // Invalid data
const invalidUser = {
  id: "one",
  name: "John",
  username: "john",
  email: "john@gmail.com"
};
    const ajv = new Ajv();

    //compile data
    const validate = ajv.compile(userschemadata);

    // Validate data
    const result = validate(invalidUser);

    // Verify result is false
    console.log("Validation Result:", result); // false
    // Print validation errors
    if (!result) {
            console.log("Validation Errors:");
            console.log(validate.errors);
    }
    expect(result).toBe(false);        
});