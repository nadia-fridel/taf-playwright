import BasePage from '../../core/BasePage.js';

class FavoritesPage extends BasePage {
    constructor(page) {
        super(page);

        this.productNames = page.locator('[data-test="product-name"]');
    }

    async open() {
        await this.navigate('/account/favorites');
    }
}

export default FavoritesPage;