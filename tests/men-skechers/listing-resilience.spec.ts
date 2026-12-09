// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Wishlist, Pagination, and Resilience', () => {
  test('Handle refresh, navigation, and transient listing failures', async ({ page }) => {
    // 1. Starting fresh, open the Skechers listing and refresh while products are loading; then navigate back and forward between listing and a product detail page.
    const listingUrl = 'https://www.tatacliq.com/search/?q=:relevance:inStockFlag:true:category:MSH1311115:brand:MBH13F00073&from=viewall';
    const productUrl = 'https://www.tatacliq.com/skechers-men-court-break-double-vented-casual-slipins-shoe/p-mp000000023507480';
    await page.goto(listingUrl);
    const notificationDismissal = page.getByRole('button', { name: 'No, Thanks' });
    if (await notificationDismissal.isVisible()) {
      await notificationDismissal.click();
    }

    const listingHeading = page.getByRole('heading', { name: 'Skechers footwear' });
    const sortControl = page.getByRole('combobox');
    const initialSortValue = await sortControl.inputValue();
    await page.keyboard.press('F5');
    if (await notificationDismissal.isVisible()) {
      await notificationDismissal.click();
    }
    await expect(listingHeading).toBeVisible();
    await expect(sortControl).toHaveValue(initialSortValue);
    const productLink = page.getByRole('link', { name: /Skechers Men COURT BREAK - DOUBLE VENTED/i });
    await expect(productLink).toBeVisible();
    await page.goto(productUrl);
    await expect(page).toHaveURL(/\/p-mp000000023507480/);
    await expect(page).toHaveTitle(/DOUBLE VENTED/i);

    await page.goBack();
    await expect(page).toHaveURL(listingUrl);
    await expect(listingHeading).toBeVisible();
    await expect(productLink).toBeVisible();
    await page.goForward();
    await expect(page).toHaveURL(/\/p-mp000000023507480/);
    await expect(page).toHaveTitle(/DOUBLE VENTED/i);

    // 2. If a temporary network or product-image failure is observable in the test environment, retry or reload the listing.
    await page.goBack();
    await expect(listingHeading).toBeVisible();
    await expect(productLink).toBeVisible();
  });
});