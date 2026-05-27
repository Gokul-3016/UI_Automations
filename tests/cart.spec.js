import { test, expect } from '@playwright/test';

const BASE_URL = 'https://ui-automation-camp.vercel.app/'; // Example demo site

test.describe('E-commerce Flow Mock Interview', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
  });

  // Test Case 1: Functional Flow
  test('should search for an item and add to cart', async ({ page }) => {
    // 1. Locate Search Bar using Playwright Best Practices (Roles/Placeholders)
    const searchBar = page.getByPlaceholder('Search products...');
    await searchBar.fill('Laptop');
    await searchBar.press('Enter');

    // 2. Wait for Results and select the first item
    const firstProduct = page.locator('.product-card').first();
    await expect(firstProduct).toBeVisible();
    
    const productName = await firstProduct.locator('h3').textContent();
    await firstProduct.getByRole('button', { name: 'Add to Cart' }).click();

    // 3. Verify Cart Count
    const cartBadge = page.locator('#cart-badge');
    await expect(cartBadge).toHaveText('1');
  });

  // Test Case 2: The "Senior" Level Task (Mocking)
  test('should show error message when Search API fails', async ({ page }) => {
    // Intercept the search API call
    await page.route('**/api/products*', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Internal Server Error' })
      });
    });

    await page.getByPlaceholder('Search products...').fill('Laptop');
    await page.getByPlaceholder('Search products...').press('Enter');

    // Verify UI Resilience
    const errorMessage = page.getByText('Something went wrong. Please try again.');
    await expect(errorMessage).toBeVisible();
  });
});