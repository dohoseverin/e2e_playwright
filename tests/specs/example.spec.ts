import { test, expect } from '@playwright/test';

test.describe('Example Test Suite', () => {
  test('should display homepage correctly', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Home/);

    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
  });

  test('should navigate to about page', async ({ page }) => {
    await page.goto('/');

    await page.click('a[href="/about"]');

    await expect(page).toHaveURL(/.*about/);
    await expect(page.locator('h1')).toContainText('About');
  });

  test('should handle form submission', async ({ page }) => {
    await page.goto('/contact');

    await page.fill('input[name="name"]', 'John Doe');
    await page.fill('input[name="email"]', 'john@example.com');
    await page.fill('textarea[name="message"]', 'Test message');

    await page.click('button[type="submit"]');

    await expect(page.locator('.success-message')).toBeVisible();
  });
});