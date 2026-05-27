import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3Dherokuapp%26oq%3Dherokuapp%26gs_lcrp%3DEgZjaHJvbWUyBggAEEUYOdIBCDIwNjZqMGoyqAIAsAIB%26sourceid%3Dchrome%26ie%3DUTF-8%26sei%3DAXEOauTqOpe9seMPx6yV0Qc&q=EhAkAUkAk9Jb8d3G2sqYOI4cGILiudAGIjBndNOM6BRfprwo8QCA_21fB3a21LFyuMfjCjvEY_Ib8nex09cqUy_1zP5HRmpKHgUyAVJaAUM');
  await page.getByRole('link', { name: 'The Internet Heroku App The-' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('link', { name: 'Multiple Windows' }).click();
  const page2Promise = page1.waitForEvent('popup');
  await page1.getByRole('link', { name: 'Click Here' }).click();
  const page2 = await page2Promise;
  const page3Promise = page1.waitForEvent('popup');
  await page1.getByRole('link', { name: 'Click Here' }).click();
  const page3 = await page3Promise;
  await page1.getByRole('link', { name: 'Frames', exact: true }).click();
  await page1.getByRole('link', { name: 'Nested Frames' }).click();
  await page1.locator('frame[name="frame-top"]').contentFrame().locator('frame[name="frame-middle"]').contentFrame().locator('body').click();
  await page1.locator('frame[name="frame-top"]').contentFrame().locator('frame[name="frame-right"]').contentFrame().getByText('RIGHT').click();
  await page1.getByRole('link', { name: 'Dynamic Loading' }).click();
  await page1.getByRole('link', { name: 'Example 1: Element on page' }).click();
  await page1.getByRole('button', { name: 'Start' }).click();
});