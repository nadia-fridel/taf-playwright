class CheckoutPage {
    constructor(page) {
        this.firstProceedButton = page.locator('[data-test="proceed-1"]');
        this.secondProceedButton = page.locator('[data-test="proceed-2"]');
        this.thirdProceedButton = page.locator('[data-test="proceed-3"]');

        this.countrySelect = page.locator('[data-test="country"]');
        this.postalCodeInput = page.locator('[data-test="postal_code"]');
        this.houseNumberInput = page.locator('[data-test="house_number"]');

        this.streetInput = page.locator('[data-test="street"]');
        this.cityInput = page.locator('[data-test="city"]');
        this.stateInput = page.locator('[data-test="state"]');

        this.paymentMethodSelect = page.locator('[data-test="payment-method"]');
        this.finishButton = page.locator('[data-test="finish"]');
    }

    async clickFirstProceed() {
        await this.firstProceedButton.click();
    }

    async clickSecondProceed() {
        await this.secondProceedButton.click();
    }

    async selectCountry(country) {
        await this.countrySelect.selectOption({ label: country });
    }

    async enterHouseNumber(houseNumber) {
        await this.houseNumberInput.fill(houseNumber);
        await this.houseNumberInput.press('Tab');
    }

    async clickThirdProceed() {
        await this.thirdProceedButton.click();
    }

    async selectPaymentMethod(paymentMethod) {
        await this.paymentMethodSelect.selectOption(paymentMethod);
    }

    async checkPayment() {
        await this.finishButton.click();
    }

    async confirmOrder() {
        await this.finishButton.click();
    }
}

export default CheckoutPage;
