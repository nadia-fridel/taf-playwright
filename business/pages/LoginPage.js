import BasePage from '../../core/BasePage.js';

class LoginPage extends BasePage {
    constructor(page) {
        super(page);

        this.emailInput = page.locator('[data-test="email"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-submit"]');
    }

    async open() {
        await this.navigate('/auth/login');
    }

    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}

export default LoginPage;
