class CategoryPage {
    constructor(page) {
        this.productNames = page.locator('[data-test="product-name"]');
        this.sortOptions = page.locator('[data-test="sort"]');
        this.productPrices = page.locator('[data-test="product-price"]');
    }

    async sortByPriceAscending() {
        await this.sortOptions.selectOption('price,asc');
    }

    async getProductPrices() {
        const prices = await this.productPrices.allTextContents();

        return prices.map(price => Number(price.replace('$', '').trim()));
    }

    async openProductByName(productName) {
        const product = this.productNames.filter({ hasText: productName }).first();

        await product.waitFor({ state: 'visible' });
        await product.click();
    }
}

export default CategoryPage;
