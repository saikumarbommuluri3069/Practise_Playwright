// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Wishlist, Pagination, and Resilience', () => {
  test("Handle adding men's Skechers shoes to wishlist as a guest", async ({ page }) => {
    // 1. Starting fresh, use the wishlist control on a men's Skechers shoe card or detail page.
    await page.goto('https://www.tatacliq.com/skechers-men-court-break-double-vented-casual-slipins-shoe/p-mp000000023507480');
    await page.getByRole('button', { name: 'No, Thanks' }).click();
    const wishlistButton = page.getByRole('button', { name: 'Wishlist', exact: true });
    await wishlistButton.click();
    const signInPrompt = page.getByText('Please enter your mobile number');
    await expect(signInPrompt).toBeVisible();
    await page.getByRole('button', { name: 'Close' }).click();

    // 2. Repeat the wishlist action once and then remove the item if guest interaction permits.
    await wishlistButton.click();
    await expect(signInPrompt).toBeVisible();
    await page.getByRole('button', { name: 'Close' }).click();
    await expect(wishlistButton).toBeVisible();
  });
});