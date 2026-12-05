class ProductPage {
    constructor(page) {
        this.productName = page.locator('[data-test="product-name"]');
        this.addToCartButton = page.locator('[data-test="add-to-cart"]');
        this.cartQuantity = page.locator('[data-test="cart-quantity"]');
        this.addToFavoritesButton = page.locator('[data-test="add-to-favorites"]');
        this.confirmationMessage = page.locator('[role="alert"]');
        this.basketLink = page.locator('[data-test="nav-cart"]');
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async addToFavorites() {
        await this.addToFavoritesButton.click();
    }

    async openBasket() {
        await this.basketLink.click();
    }

    async getCartQuantity() {
        if (await this.cartQuantity.count() === 0) {
            return 0;
        }

        return Number(await this.cartQuantity.textContent());
    }
}

export default ProductPage;