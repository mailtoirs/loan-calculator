import { test, expect, SAMPLE_USER, registerViaUI } from '../fixtures/base.js';
import { RegisterPage } from '../pages/register.page.js';

test.describe('Login page', () => {
    test.beforeEach(async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.goto();
        await registerPage.register(SAMPLE_USER);
        await registerPage.expectRedirectedToLoan();
        await page.evaluate(() => localStorage.removeItem('loanapp.session'));
    });

    test('TC-LOGIN-001 — valid credentials log the user in', async ({ loginPage, page }) => {
        await loginPage.goto();
        await loginPage.login({ email: SAMPLE_USER.email, password: SAMPLE_USER.password });
        await loginPage.expectRedirectedToLoan();
        await expect(page).toHaveURL(/loan\.html/);
    });

    test('TC-LOGIN-002 — wrong password is rejected', async ({ loginPage }) => {
        await loginPage.goto();
        await loginPage.login({ email: SAMPLE_USER.email, password: 'WrongPass1' });
        await loginPage.expectFormError(/invalid email or password/i);
    });

    test('TC-LOGIN-003 — non-existent email is rejected', async ({ loginPage }) => {
        await loginPage.goto();
        await loginPage.login({ email: 'unknown@example.com', password: 'Pass1234' });
        await loginPage.expectFormError(/invalid email or password/i);
    });

    test('TC-LOGIN-004 — email match is case-insensitive', async ({ page, loginPage }) => {
        await page.evaluate(() => {
            const users = JSON.parse(localStorage.getItem('loanapp.users') || '[]');
            const idx = users.findIndex(u => u.email === 'user@example.com');
            if (idx >= 0) {
                users[idx].email = 'User@Example.com';
                localStorage.setItem('loanapp.users', JSON.stringify(users));
            }
        });

        await loginPage.goto();
        await loginPage.login({ email: 'user@example.com', password: SAMPLE_USER.password });
        await loginPage.expectRedirectedToLoan();
        await expect(page).toHaveURL(/loan\.html/);
    });

    test('TC-LOGIN-005 — empty fields block submission', async ({ loginPage, page }) => {
        await loginPage.goto();
        await loginPage.submitButton.click();
        await expect(page).toHaveURL(/login\.html/);
    });

    test('TC-LOGIN-006 — already-authenticated user is redirected from login', async ({ loanPage, loginPage, page }) => {
        await page.evaluate(() => {
            localStorage.setItem('loanapp.session', JSON.stringify({ email: 'user@example.com', loggedInAt: Date.now() }));
        });

        await loanPage.goto();
        await expect(page).toHaveURL(/loan\.html/);

        await loginPage.goto();
        await expect(page).toHaveURL(/loan\.html/);
    });
});