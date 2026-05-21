const { test, expect } = require('@playwright/test');

test(' Edit User Test', async ({ page }) => {

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.getByPlaceholder('Username').fill('Admin');

  await page.getByPlaceholder('Password').fill('admin123');

  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('link', { name: 'Admin' }).click();

  await page.locator('.oxd-input').nth(1).fill('Admin');

  await page.getByRole('button', { name: 'Search' }).click();

  await page.locator('.bi-pencil-fill').first().click();

  await page.locator('.oxd-select-text').nth(1).click();

  await page.getByRole('option', { name: 'Disabled' }).click();

  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByText('Successfully Updated')).toBeVisible();

});