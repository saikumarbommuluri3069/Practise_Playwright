// spec: test-plans/men-skechers-shoes-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Search, Listing, and Filters', () => {
  test('Handle invalid and empty search queries', async ({ page }) => {
    // 1. Starting from a fresh storefront, submit a deliberately unmatched query (for example, a unique nonsense string).
    await page.goto('https://www.tatacliq.com/');
    const noThanksButton = page.getByRole('button', { name: 'No, Thanks' });
    if (await noThanksButton.isVisible()) {
      await noThanksButton.click();
    }

    const searchBox = page.locator('#search-text-input');
    await searchBox.fill('zxqv-no-such-shoe-918273');
    await searchBox.press('Enter');
    await expect(page.getByText(/No results found for 'zxqv-no-such-shoe-918273'/i)).toBeVisible();
    await expect(searchBox).toBeVisible();
    const noResultsUrl = page.url();

    // 2. Clear the query, submit whitespace only, then submit a query with leading/trailing spaces and mixed capitalization for Skechers men's shoes.
    await searchBox.fill('   ');
    await searchBox.press('Enter');
    await expect(page).toHaveURL(noResultsUrl);

    await searchBox.fill('  MeN SkEcHeRs ShOeS  ');
    await searchBox.press('Enter');
    const searchUrl = new URL(page.url());
    expect(searchUrl.searchParams.get('text')).toBe('MeN SkEcHeRs ShOeS');
    await expect(page.getByText(/Showing "\d+" items for "men skechers shoes"/i)).toBeVisible();
    await expect(page.locator('a.ProductModule__base').filter({ hasText: /Skechers/i }).first()).toBeVisible();
  });
});
