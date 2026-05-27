import { test as base } from '@playwright/test';

// Define the types for your fixtures
type MyFixtures = {
  userPage: any;
};

// Extend the base test with your custom fixture
export const test = base.extend<MyFixtures>({
  userPage: async ({ page }, use) => {
    // 1. Setup: Navigate and log in
    await page.goto('https://kitchen.applitools.com/');

    // 2. Use: Pass the pre-configured page to the test
    await use(page);

    // 3. Teardown: Optional cleanup logic here
    console.log('Test finished, performing cleanup if needed');
  },
});

export { expect } from '@playwright/test';
