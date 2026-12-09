// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Wishlist, Pagination, and Resilience', () => {
  test("Load more men's Skechers products without duplicates", async ({ page }) => {
    // 1. Starting fresh on the Skechers listing, record the first visible products and activate Show More Products once.
    await page.goto('https://www.tatacliq.com/search/?q=:relevance:inStockFlag:true:category:MSH1311115:brand:MBH13F00073&from=viewall');
    await page.getByRole('button', { name: 'No, Thanks' }).click();

    const listingSummary = page.getByRole('button', { name: /Buy Skechers footwear/ });
    const summaryText = await listingSummary.textContent();
    const totalMatch = summaryText?.match(/(\d+) Products/);
    expect(totalMatch, 'Listing should report its total product count').not.toBeNull();
    const totalProducts = Number(totalMatch![1]);
    const progressLabel = page.getByText(/You've viewed (?:all )?\d+\/\d+ products/);
    const productCards = page.locator('a.ProductModule__base');
    const readProgress = async () => {
      const text = await progressLabel.textContent();
      const counts = text?.match(/(\d+)\/(\d+)/);
      expect(counts, 'Listing should report the number of products currently viewed').not.toBeNull();
      return { text: text!, viewed: Number(counts![1]), total: Number(counts![2]) };
    };

    const initialProductCount = await productCards.count();
    expect(initialProductCount).toBeGreaterThan(0);
    const sampleCount = Math.min(initialProductCount, 5);
    const initialProductUrls = await Promise.all(
      Array.from({ length: sampleCount }, (_, index) => productCards.nth(index).getAttribute('href')),
    );
    expect(initialProductUrls.every((url) => url !== null)).toBeTruthy();
    expect(new Set(initialProductUrls).size).toBe(initialProductUrls.length);

    const showMoreButton = page.getByRole('button', { name: 'Show More Products' });
    await expect(showMoreButton).toBeVisible();
    await showMoreButton.click();
    let progress = await readProgress();
    expect(progress.viewed).toBeGreaterThan(initialProductCount);
    expect(progress.total).toBe(totalProducts);

    // 2. Activate Show More Products repeatedly until the listing reaches its current end or the control stops appearing.
    let loadCount = 0;
    while (progress.viewed < progress.total && loadCount < 10 && await showMoreButton.isVisible()) {
      const previousProgress = progress;
      await showMoreButton.click();
      await expect(progressLabel).not.toHaveText(previousProgress.text);
      progress = await readProgress();
      expect(progress.viewed).toBeGreaterThan(previousProgress.viewed);
      expect(progress.total).toBe(previousProgress.total);
      loadCount += 1;
    }

    expect(progress.viewed).toBe(progress.total);
    await expect(productCards).toHaveCount(progress.viewed);
    for (const [index, productUrl] of initialProductUrls.entries()) {
      expect(await productCards.nth(index).getAttribute('href')).toBe(productUrl);
    }
    await expect(progressLabel).toHaveText(/You've viewed all \d+\/\d+ products/);
    await expect(showMoreButton).toHaveCount(0);
    await expect(page.getByRole('combobox')).toBeVisible();
  });
});