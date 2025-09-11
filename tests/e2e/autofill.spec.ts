import { test, expect } from '@playwright/test';

test('autofill placeholder', async ({ page }) => {
  await page.setContent('<input id="name" />');
  await page.fill('#name', 'Alice');
  await expect(page.locator('#name')).toHaveValue('Alice');
});
