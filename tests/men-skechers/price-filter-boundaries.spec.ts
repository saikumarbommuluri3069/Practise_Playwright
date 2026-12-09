// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Search, Listing, and Filters', () => {
  test('Validate price range and boundary behavior', async ({ page }) => {
    // 1. Starting fresh on the Skechers listing, apply a valid price range that includes a visible men's Skechers shoe price.
    await page.goto('https://www.tatacliq.com/search/?q=:relevance:inStockFlag:true:category:MSH1311115:brand:MBH13F00073&from=viewall');
    const noThanksButton = page.getByRole('button', { name: 'No, Thanks' });
    if (await noThanksButton.isVisible()) {
      await noThanksButton.click();
    }

    const priceHeadings = page.getByRole('heading', { name: /^₹[\d,]+$/ });
    await expect(priceHeadings.first()).toBeVisible();
    const firstPrice = await priceHeadings.first().innerText();
    const availablePrice = Number(firstPrice.replace(/[^\d]/g, ''));
    await page.getByRole('button', { name: 'Price accordian' }).click();
    const minimumPrice = page.getByLabel('Minimum price');
    const maximumPrice = page.getByLabel('Maximum price');
    await expect(minimumPrice).toBeVisible();
    await expect(maximumPrice).toBeVisible();

    await minimumPrice.fill('0');
    await maximumPrice.fill('20000');
    await maximumPrice.press('Enter');
    await expect(minimumPrice).toHaveValue('0');
    await expect(maximumPrice).toHaveValue('20000');
    const filteredPrices = (await priceHeadings.allTextContents())
      .map((price) => Number(price.replace(/[^\d]/g, '')));
    expect(filteredPrices.length).toBeGreaterThan(0);
    expect(filteredPrices.every((price) => price >= 0 && price <= 20000)).toBe(true);
    expect(availablePrice).toBeGreaterThanOrEqual(0);
    expect(availablePrice).toBeLessThanOrEqual(20000);

    // 2. Set a range with equal minimum and maximum values at an available product price, then try a minimum greater than the maximum if the UI permits manual entry.
    await minimumPrice.fill(String(availablePrice));
    await maximumPrice.fill(String(availablePrice));
    await maximumPrice.press('Enter');
    await expect(page.getByRole('alert')).toContainText(/Min and Max price can.t be same/i);
    await expect(priceHeadings.first()).toBeVisible();

    await minimumPrice.fill(String(availablePrice + 1));
    await minimumPrice.press('Enter');
    const normalizedMinimum = Number(await minimumPrice.inputValue());
    const normalizedMaximum = Number(await maximumPrice.inputValue());
    const noResults = page.getByText(/no (products|results)/i).first();
    if (normalizedMinimum > normalizedMaximum) {
      if (await noResults.isVisible()) {
        await expect(noResults).toBeVisible();
      } else {
        await expect(page.getByRole('alert')).toContainText(/price/i);
      }
    } else {
      await expect(priceHeadings.first()).toBeVisible();
    }

    // 3. Clear the price filter.
    await page.getByRole('button', { name: 'Clear All' }).click();
    await expect(page.getByRole('heading', { name: 'Skechers footwear' })).toBeVisible();
    await page.getByRole('button', { name: 'Price accordian' }).click();
    await expect(minimumPrice).toHaveValue('');
    await expect(maximumPrice).toHaveValue('');
    await expect(priceHeadings.first()).toBeVisible();
  });
});