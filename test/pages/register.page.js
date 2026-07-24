import { expect } from '@playwright/test';
import { BasePage } from './base.page.js';

export class RegisterPage extends BasePage {
    constructor(page) {
        super(page);
        this.emailInput = page.getByLabel('Email');
        this.passwordInput = page.getByLabel('Password', { exact: true });
        this.confirmInput = page.getByLabel('Confirm Password');
        this.firstNameInput = page.getByLabel('First Name');
        this.lastNameInput = page.getByLabel('Last Name');
        this.countrySelect = page.getByLabel('Country');
        this.submitButton = page.getByRole('button', { name: 'Register' });
        this.errors = {
            email: page.locator('#err-email'),
            password: page.locator('#err-password'),
            confirm: page.locator('#err-confirm'),
            firstName: page.locator('#err-firstName'),
            lastName: page.locator('#err-lastName'),
            country: page.locator('#err-country')
        };
    }

    async goto() {
        await this.page.goto('/register.html');
    }

    async register({ email, password, confirm, firstName, lastName, country }) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.confirmInput.fill(confirm ?? password);
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.countrySelect.selectOption(country);
        await this.submitButton.click();
    }

    async expectFieldError(field, message) {
        await expect(this.errors[field]).toHaveText(message);
    }

    async expectRedirectedToLoan() {
        await expect(this.page).toHaveURL(/loan\.html(\?|$)/);
    }
}