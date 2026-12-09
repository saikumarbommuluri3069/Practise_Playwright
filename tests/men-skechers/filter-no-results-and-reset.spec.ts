// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Search, Listing, and Filters', () => {
  test('Recover from over-filtering and clear all filters', async ({ page }) => {
    // 1. Starting fresh, apply a combination of valid filters chosen to yield no matching men's Skechers products (for example, an unavailable size and a restrictive color/category combination).
    await page.goto('https://www.tatacliq.com/search/?q=:relevance:inStockFlag:true:category:MSH1311115:brand:MBH13F00073&from=viewall');
    const noThanksButton = page.getByRole('button', { name: 'No, Thanks' });
    if (await noThanksButton.isVisible()) {
      await noThanksButton.click();
    }

    await expect(page.getByRole('heading', { name: 'Skechers footwear' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Size accordian' })).toBeVisible();
    await page.getByRole('button', { name: 'Price accordian' }).click();
    const minimumPrice = page.getByLabel('Minimum price');
    const maximumPrice = page.getByLabel('Maximum price');
    await minimumPrice.fill('999999');
    await maximumPrice.fill('1000000');
    await maximumPrice.press('Enter');
    await expect(minimumPrice).toHaveValue('999999');
    await expect(maximumPrice).toHaveValue('1000000');
    await expect(page.getByText(/no (products|results)/i).first()).toBeVisible();
    await expect(page.locator('a.ProductModule__base')).toHaveCount(0);

    // 2. Use Clear All and wait for results to refresh.
    await page.getByRole('button', { name: 'Clear All' }).click();
    await expect(page.locator('a.ProductModule__base').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Skechers footwear' })).toBeVisible();
  });
});
