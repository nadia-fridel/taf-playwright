import BasePage from '../../core/BasePage.js';

class RegisterPage extends BasePage {
    constructor(page) {
        super(page);

        this.firstNameInput = page.locator('[data-test="first-name"]');
        this.lastNameInput = page.locator('[data-test="last-name"]');
        this.dateOfBirthInput = page.locator('[data-test="dob"]');
        this.countrySelect = page.locator('[data-test="country"]');
        this.postalCodeInput = page.locator('[data-test="postal_code"]');
        this.houseNumberInput = page.locator('[data-test="house_number"]');

        this.streetInput = page.locator('[data-test="street"]');
        this.cityInput = page.locator('[data-test="city"]');
        this.stateInput = page.locator('[data-test="state"]');

        this.phoneInput = page.locator('[data-test="phone"]');
        this.emailInput = page.locator('[data-test="email"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.registerButton = page.locator('[data-test="register-submit"]');
    }

    async open() {
        await this.navigate('/auth/register');
    }

    async register(user) {
        await this.firstNameInput.fill(user.firstName);
        await this.lastNameInput.fill(user.lastName);
        await this.dateOfBirthInput.fill(user.dateOfBirth);
        await this.countrySelect.selectOption(user.countryCode);

        await this.postalCodeInput.fill(user.postalCode);
        await this.houseNumberInput.fill(user.houseNumber);

        await this.streetInput.waitFor({ state: 'visible' });
        await this.page.waitForFunction(() => {
            const street = document.querySelector('[data-test="street"]');
            const city = document.querySelector('[data-test="city"]');
            const state = document.querySelector('[data-test="state"]');

            return Boolean(
                street?.value.trim() &&
                city?.value.trim() &&
                state?.value.trim()
            );
        });

        await this.phoneInput.fill(user.phone);
        await this.emailInput.fill(user.email);
        await this.passwordInput.fill(user.password);

        await this.registerButton.click();
    }
}

export default RegisterPage;

