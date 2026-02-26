import { test, expect } from '@playwright/test';

test('open board and edit cell placeholder flow', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('TaskGrid')).toBeVisible();
});
