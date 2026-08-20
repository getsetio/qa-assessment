import { test, expect } from '@playwright/test';

// Reference test showing the project's conventions. You don't need to modify this file,
// but feel free to use it as a style guide for the tests you write.
test('login page renders the CareAccess sign-in form', async ({ page }) => {
  await page.goto('/login.html');
  await expect(page.locator('h1')).toHaveText('CareAccess Patient Portal');
  await expect(page.locator('#username')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();
});
