// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Search, Listing, and Filters', () => {
  test("Sort men's Skechers shoe results", async ({ page }) => {
    // 1. Starting fresh on the men's Skechers results, select Price Low to High and compare several displayed product prices.
    await page.goto('https://www.tatacliq.com/search/?q=:relevance:inStockFlag:true:category:MSH1311115:brand:MBH13F00073&from=viewall');
    const noThanksButton = page.getByRole('button', { name: 'No, Thanks' });
    if (await noThanksButton.isVisible()) {
      await noThanksButton.click();
    }

    const sortControl = page.getByRole('combobox');
    const priceHeadings = page.getByRole('heading', { name: /^₹[\d,]+$/ });
    await expect(priceHeadings.first()).toBeVisible();
    const readDisplayedPrices = async () => (await priceHeadings.allTextContents())
      .slice(0, 10)
      .map((text) => Number(text.replace(/[^\d]/g, '')));
    const isOrdered = (prices: number[], direction: 'ascending' | 'descending') =>
      prices.length > 1 && prices.every((price, index) => Number.isFinite(price) && (index === 0 || (
        direction === 'ascending' ? prices[index - 1] <= price : prices[index - 1] >= price
      )));

    await sortControl.selectOption('price-asc');
    await expect(sortControl).toHaveValue('price-asc');
    await expect.poll(async () => isOrdered(await readDisplayedPrices(), 'ascending'), { timeout: 10000 }).toBe(true);

    // 2. Select Price High to Low, then New Arrivals and Discounts if these options are available.
    await sortControl.selectOption('price-desc');
    await expect(sortControl).toHaveValue('price-desc');
    await expect.poll(async () => isOrdered(await readDisplayedPrices(), 'descending'), { timeout: 10000 }).toBe(true);

    await sortControl.selectOption('isProductNew');
    await expect(sortControl).toHaveValue('isProductNew');
    await sortControl.selectOption('isDiscountedPrice');
    await expect(sortControl).toHaveValue('isDiscountedPrice');

    // 3. Refresh the listing after sorting.
    await page.reload();
    await expect(priceHeadings.first()).toBeVisible();
    await expect(sortControl).toHaveValue('isDiscountedPrice');
  });
});