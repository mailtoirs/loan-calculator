import { expect } from '@playwright/test';
import { BasePage } from './base.page.js';

export class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.emailInput = page.getByLabel('Email');
        this.passwordInput = page.getByLabel('Password');
        this.submitButton = page.getByRole('button', { name: 'Sign in' });
        this.formError = page.locator('#form-error');
    }

    async goto() {
        await this.page.goto('/login.html');
    }

    async login({ email, password }) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }

    async expectFormError(message) {
        await expect(this.formError).toHaveText(message);
    }

    async expectRedirectedToLoan() {
        await expect(this.page).toHaveURL(/loan\.html(\?|$)/);
    }
}