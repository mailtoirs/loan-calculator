import { test as base, expect } from '@playwright/test';
import { RegisterPage } from '../pages/register.page.js';
import { LoginPage } from '../pages/login.page.js';
import { LoanPage } from '../pages/loan.page.js';

export const SAMPLE_USER = {
    email: 'user@example.com',
    password: 'Pass1234',
    firstName: 'Test',
    lastName: 'User',
    country: 'United States'
};

export const ALTERNATE_USER = {
    email: 'mixed@Example.COM',
    password: 'Password',
    firstName: 'Case',
    lastName: 'Sensitive',
    country: 'Sri Lanka'
};

const BASE_URL = 'http://localhost:8080';

export const test = base.extend({
    context: async ({ browser }, use) => {
        const context = await browser.newContext({ baseURL: BASE_URL });
        await use(context);
        await context.close();
    },
    registerPage: async ({ page }, use) => use(new RegisterPage(page)),
    loginPage: async ({ page }, use) => use(new LoginPage(page)),
    loanPage: async ({ page }, use) => use(new LoanPage(page))
});

export async function registerViaUI(registerPage, user = SAMPLE_USER) {
    await registerPage.goto();
    await registerPage.register(user);
    await registerPage.expectRedirectedToLoan();
}

export async function signOut(loanPage) {
    await loanPage.signOut();
}

export { expect };