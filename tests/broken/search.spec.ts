import { test, expect } from '@playwright/test';

// TODO(QA): This test has been reported as failing intermittently in CI.
// Investigate and fix it — see Task 6 in TASKS.md. Do not change app/ to make it pass.
test('search filters the patient list down to a single match', async ({ page }) => {
  await page.goto('/login.html');
  await page.fill('#username', 'sdet@careaccess.com');
  await page.fill('#password', 'CareAccess123!');
  await page.click('#login-btn');

  await page.waitForURL('**/patients.html');
  await page.waitForTimeout(100);

  await page.fill('#search-input', 'Alice');

  const rows = page.locator('#patients-body tr');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('Alice Nguyen');
});
