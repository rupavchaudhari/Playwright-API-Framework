
import { test, expect } from '@playwright/test';

test('Mock API response using page.route()', async ({ page }) => {

    await page.route('**/api/users/1', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                id: 1,
                name: 'Mock John',
                username: 'mockjohn'
            })
        });
    });

    await page.goto('https://example.com/api/users/1');

    const responseBody = await page.locator('body').innerText();
    const user = JSON.parse(responseBody);

    expect(user.id).toBe(1);
    expect(user.name).toBe('Mock John');
    expect(user.username).toBe('mockjohn');
});
