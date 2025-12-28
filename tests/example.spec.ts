import { test, expect } from '@playwright/test';

test.describe('Google Search', () => {
  test('should display Google homepage', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Google/);
  });

  test('should perform a search', async ({ page }) => {
    await page.goto('/');

    // Accept cookies if dialog appears
    const acceptButton = page.getByRole('button', { name: /accept/i });
    if (await acceptButton.isVisible({ timeout: 2000 }).catch(() => false)) {
      await acceptButton.click();
    }

    // Search for Playwright
    await page.getByRole('combobox', { name: 'Search' }).fill('Playwright testing');
    await page.keyboard.press('Enter');

    // Verify search results appear
    await expect(page.locator('#search')).toBeVisible();
  });
});
