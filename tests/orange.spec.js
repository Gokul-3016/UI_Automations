import { test, expect } from '@playwright/test'

test.describe.only('Orange hrm', () => {

  test('ornage HRM login', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page).toHaveTitle('OrangeHRM');
    //await page.pause();
    await page.getByRole('textbox', { name: 'Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('link', { name: 'My Info' }).click();
    await page.locator('//p[@class="oxd-userdropdown-name"]').click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();  
    await page.close();
  });

})
