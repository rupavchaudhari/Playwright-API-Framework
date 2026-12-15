import {test,expect} from '@playwright/test';

test('mockNegativeScenarios-invalid user', async({request})=>
{
    const response = await request.get('http://localhost:3001/users/invalid');
    expect(response.status()).toBe(400);
    const responsebody = await response.json();
    expect(responsebody.message).toBe('Bad request');
});
test('mockNegativeScenarios-unauthorised user', async({request})=>
{
    const response1 = await request.get('http://localhost:3001/users/unauthorized');
    expect(response1.status()).toBe(401);
    const responsebody = await response1.json();
    expect(responsebody.message).toBe('Unauthorized access');
});
test('mockNegativeScenarios-server-error', async({request})=>
{
    const response2 = await request.get('http://localhost:3001/users/server-error');
    expect(response2.status()).toBe(500);
    const responsebody = await response2.json();
    expect(responsebody.message).toBe('Internal server error');
});
