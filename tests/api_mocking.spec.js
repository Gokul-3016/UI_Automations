import { test } from '@playwright/test';

test('Mock a GET request to show custom user data', async ({ page }) => {
    // 1. Set up the interceptor BEFORE navigating
    await page.route('**/api/users/*', async (route) => {
        const json = {
            data: {
                id: 100,
                first_name: "Test",
                last_name: "User"
            }
        };

        // Fulfill the route with our mock JSON
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(json),
        });
        // 2. Now navigate to the page
        await page.goto('https://reqres.in/');
    });
    // When the app calls /api/users/2, it will receive "Test User" instead of the real data
});
// use page.route to force a 500 Internal Server Error to see if your UI shows a "Try again" message.
test('Simulate a Server Error', async ({ page }) => {
    await page.route('**/api/users?page=2', route => {
        route.fulfill({
            status: 500,
            body: 'Internal Server Error'
        });
    });

    await page.goto('https://reqres.in/');
    // Assert that your UI displays an error notification
});

test('Block images to speed up testing', async ({ page }) => {
    // Block all requests ending in .png or .jpg
    await page.route('**/*.{png,jpg,jpeg}', route => route.abort());

    await page.goto('https://reqres.in/');
    // The page will load without any images
});
