const { test, expect } = require('@playwright/test');
const commonVariables = require('../data/commonVariables');

test('BasicLogOn', async ({ page }) => {
  await page.goto(commonVariables.baseUrl);

  // Basic smoke check to verify the page loaded.
  await expect(page).toHaveURL(commonVariables.baseUrl);
  await expect(page).toHaveTitle(/.+/);
});

test('shared username data is available for tests', async () => {
  expect(commonVariables.users.admin.username).toContain('@');
});
