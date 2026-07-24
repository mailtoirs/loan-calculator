import { test, expect, SAMPLE_USER } from '../fixtures/base.js';

test.describe('Registration page', () => {
    test.beforeEach(async ({ registerPage }) => {
        await registerPage.goto();
    });

    test('TC-REG-001 — successful registration redirects to loan page', async ({ registerPage, page }) => {
        await registerPage.register(SAMPLE_USER);
        await registerPage.expectRedirectedToLoan();
        await expect(page).toHaveURL(/loan\.html/);
    });

    test('TC-REG-002 — duplicate email is rejected', async ({ registerPage, loanPage, page }) => {
        await registerPage.register(SAMPLE_USER);
        await registerPage.expectRedirectedToLoan();
        await loanPage.signOut();

        await registerPage.goto();
        await registerPage.register(SAMPLE_USER);
        await registerPage.expectFieldError('email', /already registered/i);
        await expect(page).toHaveURL(/register\.html/);
    });

    test('TC-REG-003 — password shorter than 8 characters is rejected', async ({ registerPage }) => {
        await registerPage.register({
            ...SAMPLE_USER,
            email: 'short@example.com',
            password: 'Pass123',
            confirm: 'Pass123'
        });
        await registerPage.expectFieldError('password', /8.+12 characters/);
    });

    test('TC-REG-004 — password of exactly 8 characters is accepted', async ({ registerPage, page }) => {
        await registerPage.register({
            ...SAMPLE_USER,
            email: 'minlen@example.com',
            password: 'Password',
            confirm: 'Password'
        });
        await registerPage.expectRedirectedToLoan();
        await expect(page).toHaveURL(/loan\.html/);
    });

    test('TC-REG-005 — password of exactly 12 characters is accepted', async ({ registerPage, page }) => {
        await registerPage.register({
            ...SAMPLE_USER,
            email: 'maxlen@example.com',
            password: 'Password1234',
            confirm: 'Password1234'
        });
        await registerPage.expectRedirectedToLoan();
        await expect(page).toHaveURL(/loan\.html/);
    });

    test('TC-REG-006 — password longer than 12 characters is rejected', async ({ registerPage }) => {
        await registerPage.register({
            ...SAMPLE_USER,
            email: 'toolong@example.com',
            password: 'Password12345',
            confirm: 'Password12345'
        });
        await registerPage.expectFieldError('password', /8.+12 characters/);
    });

    test('TC-REG-007 — mismatched confirm password is rejected', async ({ registerPage }) => {
        await registerPage.register({
            ...SAMPLE_USER,
            password: 'Pass1234',
            confirm: 'Pass9999'
        });
        await registerPage.expectFieldError('confirm', /do not match/i);
    });

    test('TC-REG-008 — invalid email format is rejected', async ({ registerPage }) => {
        await registerPage.register({
            ...SAMPLE_USER,
            email: 'notanemail'
        });
        await registerPage.expectFieldError('email', /valid email/i);
    });

    test('TC-REG-009 — empty required fields block submission', async ({ registerPage, page }) => {
        await registerPage.submitButton.click();
        await expect(page).toHaveURL(/register\.html/);
    });

    test('TC-REG-010 — whitespace-only first name is rejected', async ({ registerPage }) => {
        await registerPage.register({
            ...SAMPLE_USER,
            email: 'ws@example.com',
            firstName: '   '
        });
        await registerPage.expectFieldError('firstName', /required/i);
    });
});