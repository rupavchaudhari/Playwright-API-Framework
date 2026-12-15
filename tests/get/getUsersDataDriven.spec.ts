import { test, expect } from '@playwright/test';
import users from '../../test-data/users.json';

for (const user of users) {

    test(`GET - Verify user ${user.id}`, async ({ request }) => {

        const response = await request.get(`/users/${user.id}`);

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(responseBody.id).toBe(user.id);
        expect(responseBody.name).toBe(user.name);
        expect(responseBody.username).toBe(user.username);

    });
}