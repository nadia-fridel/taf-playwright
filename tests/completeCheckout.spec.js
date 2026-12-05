import { test, expect } from '@playwright/test';
import productData from '../data/productData.js';
import checkoutData from '../data/checkoutData.js';

import CategoryPage from '../business/pages/CategoryPage.js';
import ProductPage from '../business/pages/ProductPage.js';
import CheckoutPage from '../business/pages/CheckoutPage.js';

test.use({ storageState: 'service/.auth/user.json' });

test('Scenario 7: Complete checkout successfully', async ({ page }) => {
    const categoryPage = new CategoryPage(page);
    const productPage = new ProductPage(page);
    const checkoutPage = new CheckoutPage(page);

    await page.goto('/');

    await categoryPage.openProductByName(productData.name);

    await productPage.addToCart();

    await expect(productPage.confirmationMessage).toBeVisible();
    await expect(productPage.confirmationMessage).toContainText('añadido');

    await productPage.openBasket();

    await checkoutPage.clickFirstProceed();

    await expect(page.getByText('ya has iniciado sesión', { exact: false }))
        .toBeVisible();

    await checkoutPage.clickSecondProceed();

    await checkoutPage.selectCountry(checkoutData.country);

    await expect(checkoutPage.postalCodeInput)
        .toHaveValue(checkoutData.postalCode);

    await checkoutPage.enterHouseNumber(checkoutData.houseNumber);

    await expect(checkoutPage.streetInput)
        .toHaveValue(checkoutData.expectedAddress.street);

    await expect(checkoutPage.cityInput)
        .toHaveValue(checkoutData.expectedAddress.city);

    await expect(checkoutPage.stateInput)
        .toHaveValue(checkoutData.expectedAddress.state);

    await checkoutPage.clickThirdProceed();

    await checkoutPage.selectPaymentMethod(checkoutData.paymentMethod);

    await checkoutPage.checkPayment();

    await expect(checkoutPage.finishButton).toBeVisible();
    await expect(checkoutPage.finishButton).toContainText('Confirmar');

    await checkoutPage.confirmOrder();

    await expect(page.getByText('¡Gracias por tu pedido!', { exact: false }))
        .toBeVisible();

    await expect(page.locator('body')).toContainText('INV-');
});

