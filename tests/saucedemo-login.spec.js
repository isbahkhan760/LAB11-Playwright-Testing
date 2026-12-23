
const { test, expect } = require('@playwright/test');

test('valid user can open the inventory page', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]')
    .fill(process.env.SAUCE_USERNAME);

  await page.locator('[data-test="password"]')
    .fill(process.env.SAUCE_PASSWORD);

  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/inventory/);

  await expect(page.locator('.inventory_list')).toBeVisible();

});
