const { test, expect } = require('@playwright/test');

test('Delete User Test', async ({ page }) => {

  const username = `deltest${Date.now()}`;

  // ── 1. LOGIN ──────────────────────────────────────────────────────────────
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('h6')).toContainText('Dashboard', { timeout: 30000 });

  // ── 2. CREATE A DEDICATED USER TO DELETE ─────────────────────────────────
  await page.getByRole('link', { name: 'Admin' }).click();
  await expect(page.getByRole('button', { name: 'Add' })).toBeVisible({ timeout: 30000 });
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByPlaceholder('Type for hints...')).toBeVisible({ timeout: 30000 });

  // Select User Role = ESS
  await page.locator('.oxd-select-text').first().click();
  await page.getByRole('option', { name: 'ESS' }).click();

  // Select Employee Name via autocomplete
  const empInput = page.getByPlaceholder('Type for hints...');
  await empInput.click();
  await empInput.type('a', { delay: 100 });
  await page.waitForSelector('.oxd-autocomplete-dropdown', { timeout: 15000 });
  await page.locator('.oxd-autocomplete-dropdown .oxd-autocomplete-option').first().click();

  // Select Status = Enabled
  await page.locator('.oxd-select-text').nth(1).click();
  await page.getByRole('option', { name: 'Enabled' }).click();

  // Fill Username and Password
  await page.locator('.oxd-input').nth(2).fill(username);
  await page.locator('input[type="password"]').first().fill('Test@1234');
  await page.locator('input[type="password"]').nth(1).fill('Test@1234');

  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Successfully Saved')).toBeVisible({ timeout: 15000 });

  // ── 3. SEARCH FOR THE USER ────────────────────────────────────────────────
  await page.getByRole('link', { name: 'Admin' }).click();
  await expect(page.getByRole('button', { name: 'Search' })).toBeVisible({ timeout: 30000 });

  await page.locator('input.oxd-input').nth(1).fill(username);
  await page.getByRole('button', { name: 'Search' }).click();
  await page.waitForLoadState('networkidle', { timeout: 30000 });

  const userRow = page.locator('.oxd-table-body .oxd-table-row', { hasText: username });
  await expect(userRow).toBeVisible({ timeout: 15000 });

  // ── 4. DELETE THE USER ────────────────────────────────────────────────────
  await userRow.locator('button:has(.bi-trash)').click();
  await expect(page.getByRole('heading', { name: 'Are You Sure?' })).toBeVisible({ timeout: 10000 });
  await page.getByRole('button', { name: 'Yes, Delete' }).click();

  // ── 5. ASSERT DELETION WAS SUCCESSFUL ────────────────────────────────────
  await expect(page.getByText('Successfully Deleted')).toBeVisible({ timeout: 15000 });

  // Search again — user must no longer exist
  await page.locator('input.oxd-input').nth(1).fill(username);
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByText('No Records Found')).toBeVisible({ timeout: 15000 });
});