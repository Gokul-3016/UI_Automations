import { test, expect} from '@playwright/test';
import { beforeEach } from 'node:test';
test.describe('All my tests from applitools',() => {

test.beforeEach('kitchen api ', async({page}) => {
    await page.goto('https://kitchen.applitools.com/');
    await expect(page).toHaveTitle('The Kitchen');
    
});

test.only('kitchen api ', async({page}) => {
    await page.locator('//h3[contains(text(), "API")]').click();
    await page.pause();

});

test('kitchen table ', async({page}) => {
    await page.locator('//h3[contains(text(), "Table")]').click();

});
test('kitchen alert ', async({page}) => {
    await page.locator('//h3[contains(text(), "Aalert")]').click();

});
// test.afterEach, async({page}) => {
//     await page.close();
// }

});