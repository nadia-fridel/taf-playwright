import { test, expect } from '@playwright/test';
import CategoryPage from '../business/pages/CategoryPage.js';

test('Scenario 2: Sort products by price in ascending order', async ({ page }) => {
    const categoryPage = new CategoryPage(page);
    await page.goto('/');

    await expect(categoryPage.productPrices.first()).toBeVisible();

    const pricesBeforeSort = await categoryPage.getProductPrices();
    await categoryPage.sortByPriceAscending();

    await expect.poll(async () => {
        const pricesAfterSort = await categoryPage.getProductPrices();

        return pricesAfterSort.length > 0 &&
            pricesAfterSort[0] !== pricesBeforeSort[0];
    }, { timeout: 10000 }).toBe(true);

    const prices = await categoryPage.getProductPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

