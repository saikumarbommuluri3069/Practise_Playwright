// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Search, Listing, and Filters', () => {
  test("Find men's Skechers shoes with a valid search", async ({ page }) => {
    // 1. Starting from the fresh storefront, enter a valid query such as “men skechers shoes” in the product search field and submit it.
    await page.goto('https://www.tatacliq.com/');
    const noThanksButton = page.getByRole('button', { name: 'No, Thanks' });
    if (await noThanksButton.isVisible()) {
      await noThanksButton.click();
    }

    const searchBox = page.locator('#search-text-input');
    await searchBox.fill('men skechers shoes');
    await searchBox.press('Enter');

    await expect(page).toHaveURL(/\/search\/.*text=men%20skechers%20shoes/i);

    // 2. Open a visible matching shoe listing.
    const matchingShoe = page.locator('a.ProductModule__base').filter({ hasText: /Skechers.*Men/i }).first();
    await expect(matchingShoe).toBeVisible();
    const productPagePromise = page.waitForEvent('popup');
    await matchingShoe.click();
    const productPage = await productPagePromise;

    await expect(productPage).toHaveTitle(/Skechers.*Men/i);
    await expect(productPage.getByRole('heading', { name: /Skechers.*Men/i }).first()).toBeVisible();
    await expect(productPage.getByText(/₹\s*[\d,]+/).first()).toBeVisible();
    await expect(productPage.locator('img[alt*="Skechers"]').first()).toBeVisible();
    await expect(productPage.getByText(/^UK\/IND-\d+$/).first()).toBeVisible();
  });
});
