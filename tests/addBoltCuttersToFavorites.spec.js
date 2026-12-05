import { test, expect } from '@playwright/test';
import productData from '../data/productData.js';

import CategoryPage from '../business/pages/CategoryPage.js';
import ProductPage from '../business/pages/ProductPage.js';
import FavoritesPage from '../business/pages/FavoritesPage.js';

test.use({ storageState: 'service/.auth/user.json' });

test('Scenario 6: Add Bolt Cutters to favorites', async ({ page }) => {
    const categoryPage = new CategoryPage(page);
    const productPage = new ProductPage(page);
    const favoritesPage = new FavoritesPage(page);

    await page.goto('/');

    await categoryPage.openProductByName(productData.name);

    await expect(productPage.productName).toBeVisible();
    await expect(productPage.productName).toContainText(productData.name);

    await productPage.addToFavorites();

    await expect(productPage.confirmationMessage).toBeVisible();
    await expect(productPage.confirmationMessage).toContainText('favoritos');

    await favoritesPage.open();

    await expect(favoritesPage.productNames).toContainText(productData.name);
});
