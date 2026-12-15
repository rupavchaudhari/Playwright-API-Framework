import { test, expect } from '@playwright/test';

test('Automate the mock API', async ({ request }) => {

    const response = await request.get('http://localhost:3001/users/1');
    expect(response.status()).toBe(200);
    const responsebody = await response.json();
    expect(responsebody.username).toBe('john');
    expect(responsebody.id).toBe(1);
    expect(responsebody.name).toBe('John');
    expect(responsebody.email).toBe('john@gmail.com');
    //const header = response.headers();
    expect(response.headers()['content-type']).toContain('application/json');

});
