const { test, expect } = require('@playwright/test');

test('  Search user Test', async ({ page }) => {

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.getByPlaceholder('Username').fill('Admin');

  await page.getByPlaceholder('Password').fill('admin123');

  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('link', { name: 'Admin' }).click();

  await page.locator('.oxd-input').nth(1).fill('Admin');

  await page.getByRole('button', { name: 'Search' }).click();

 await expect(page.getByRole('heading', { name: 'Admin' })).toBeVisible();
});