import { expect, test } from '@playwright/test';

test('landing → app shell → tab navigation', async ({ page, isMobile }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Find the right hospital');

  await page.getByRole('link', { name: 'Open app' }).click();
  await expect(page).toHaveURL(/\/app$/);
  await expect(page.getByRole('region', { name: 'Services' }).getByRole('button')).toHaveCount(8);

  // Mobile web uses the bottom tab bar; desktop uses the top nav.
  if (isMobile) {
    await page.getByRole('button', { name: 'Your Bookings' }).click();
  } else {
    await page.getByRole('link', { name: 'Your Bookings' }).click();
  }
  await expect(page).toHaveURL(/\/app\/bookings$/);
  await expect(page.getByText('No bookings yet')).toBeVisible();
});

test('no horizontal scroll at phone width', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
