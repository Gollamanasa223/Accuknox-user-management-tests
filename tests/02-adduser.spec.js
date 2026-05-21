const { test, expect } = require('@playwright/test');

test('Add User Test', async ({ page }) => {

  const username = `testuser${Date.now()}`;

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.getByPlaceholder('Username').fill('Admin');

  await page.getByPlaceholder('Password').fill('admin123');

  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('link', { name: 'Admin' }).click();

  await page.getByRole('button', { name: 'Add' }).click();

  await page.locator('.oxd-select-text').first().click();

  await page.getByRole('option', { name: 'ESS' }).click();

  await page.getByPlaceholder('Type for hints...').fill('Peter');

  await page.waitForTimeout(3000);

  await page.getByRole('option').first().click();

  await page.locator('.oxd-select-text').nth(1).click();

  await page.getByRole('option', { name: 'Enabled' }).click();

  await page.locator('.oxd-input').nth(2).fill(username);

  await page.locator('input[type="password"]').first().fill('Test@1234');

  await page.locator('input[type="password"]').nth(1).fill('Test@1234');

  await page.waitForTimeout(2000);

  await page.getByRole('button', { name: 'Save' }).click();

  await page.waitForTimeout(5000);

});