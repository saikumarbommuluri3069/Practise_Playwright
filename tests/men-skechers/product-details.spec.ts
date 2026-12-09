// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Product Details and Selection', () => {
  test("Verify men's Skechers product detail information", async ({ page }) => {
    // 1. Starting fresh, open an in-stock men's Skechers shoe from the listing.
    await page.goto('https://www.tatacliq.com/search/?q=:relevance:inStockFlag:true:category:MSH1311115:brand:MBH13F00073&from=viewall');
    const noThanksButton = page.getByRole('button', { name: 'No, Thanks' });
    if (await noThanksButton.isVisible()) {
      await noThanksButton.click();
    }

    const productCard = page.locator('a.ProductModule__base').first();
    await expect(productCard).toBeVisible();
    await expect(productCard).toContainText(/Skechers/i);
    await expect(productCard).toContainText(/Men/i);
    const productPagePromise = page.waitForEvent('popup');
    await productCard.click();
    const productPage = await productPagePromise;

    await expect(productPage).toHaveTitle(/Skechers.*Men/i);
    await expect(productPage.getByRole('heading', { name: /Skechers.*Men/i }).first()).toBeVisible();
    await expect(productPage.getByText(/₹\s*[\d,]+/).first()).toBeVisible();
    await expect(productPage.getByText(/\d+% off/i).first()).toBeVisible();
    const productImages = productPage.locator('img[alt*="Skechers"]');
    await expect(productImages.first()).toBeVisible();
    await expect(productPage.getByText(/^UK\/IND-\d+$/).first()).toBeVisible();
    await expect(productPage.getByRole('button', { name: 'Add To Bag' })).toBeVisible();

    // 2. Inspect available product images and size choices, then use browser back to return to the listing.
    await productImages.nth(1).click();
    await productPage.keyboard.press('Escape');
    await expect(productImages.first()).toBeVisible();
    await expect(productPage.getByText(/^UK\/IND-\d+$/).first()).toBeVisible();
    await productPage.close();
    await expect(productCard).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Skechers footwear' })).toBeVisible();
  });
});
