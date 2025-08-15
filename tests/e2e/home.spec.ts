import { test, expect } from '@playwright/test';

test('homepage loads and hero visible', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL('/');
  await expect(page.locator('main#main-content')).toBeVisible();
  await expect(page.locator('section[aria-label="Hero section with interactive 3D model"]')).toBeVisible();
});
