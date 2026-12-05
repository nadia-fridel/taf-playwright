import { test, expect } from '@playwright/test';
import productData from '../data/productData.js';

import CategoryPage from '../business/pages/CategoryPage.js';
import ProductPage from '../business/pages/ProductPage.js';

test('Scenario 5: Add Bolt Cutters to the basket and update the cart counter', async ({ page }) => {
    const categoryPage = new CategoryPage(page);
    const productPage = new ProductPage(page);

    await page.goto('/');

    const initialQuantity = await productPage.getCartQuantity();

    await expect(
        categoryPage.productNames.filter({ hasText: productData.name }).first()
    ).toBeVisible();

    await categoryPage.openProductByName(productData.name);

    await expect(productPage.productName).toBeVisible();
    await expect(productPage.productName).toContainText(productData.name);

    await productPage.addToCart();

    await expect(productPage.confirmationMessage).toBeVisible();
    await expect(productPage.confirmationMessage)
        .toHaveText('Producto añadido al carrito.');

    await expect(productPage.cartQuantity).toBeVisible();

    await expect.poll(
        () => productPage.getCartQuantity()
    ).toBe(initialQuantity + 1);
});
