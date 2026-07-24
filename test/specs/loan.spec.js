import { test, expect, registerViaUI } from '../fixtures/base.js';
import { LoanPage, parseAmount } from '../pages/loan.page.js';

async function loginAsSample(registerPage, loanPage) {
    await registerViaUI(registerPage);
    await expect(loanPage.userInfo).not.toHaveText(/^$/);
}

test.describe('Loan calculation page', () => {
    test.beforeEach(async ({ registerPage, loanPage }) => {
        await loginAsSample(registerPage, loanPage);
    });

    test('TC-LOAN-001 — standard calculation produces correct schedule', async ({ loanPage }) => {
        await loanPage.calculate({ amount: 200000, rate: 5 });
        await loanPage.expectResultsVisible();
        await expect(loanPage.scheduleRows).toHaveCount(60);
        await expect(loanPage.summary).toContainText(/\$3,774\.25/);
        await expect(loanPage.summary).toContainText(/\$26,454\.80/);
        await expect(loanPage.summary).toContainText(/\$226,454\.80/);
    });

    test('TC-LOAN-002 — boundary: minimum loan amount (100,000)', async ({ loanPage }) => {
        await loanPage.calculate({ amount: 100000, rate: 5 });
        await loanPage.expectResultsVisible();
        await expect(loanPage.scheduleRows).toHaveCount(60);
        await expect(loanPage.summary).toContainText(/\$1,887\.12/);
    });

    test('TC-LOAN-003 — boundary: maximum loan amount (1,000,000)', async ({ loanPage }) => {
        await loanPage.calculate({ amount: 1000000, rate: 5 });
        await loanPage.expectResultsVisible();
        await expect(loanPage.scheduleRows).toHaveCount(60);
        await expect(loanPage.summary).toContainText(/\$18,871\.23/);
    });

    test('TC-LOAN-004 — boundary: minimum interest rate (0.1%)', async ({ loanPage }) => {
        await loanPage.calculate({ amount: 200000, rate: 0.1 });
        await loanPage.expectResultsVisible();
        await expect(loanPage.scheduleRows).toHaveCount(60);
        await expect(loanPage.summary).toContainText(/\$3,34\d\.\d\d/);
    });

    test('TC-LOAN-005 — boundary: maximum interest rate (30.0%)', async ({ loanPage }) => {
        await loanPage.calculate({ amount: 200000, rate: 30 });
        await loanPage.expectResultsVisible();
        await expect(loanPage.scheduleRows).toHaveCount(60);
        await expect(loanPage.summary).toContainText(/\$6,47\d\.\d\d/);
    });

    test('TC-LOAN-006 — loan amount below minimum is rejected', async ({ loanPage }) => {
        await loanPage.calculate({ amount: 99999, rate: 5 });
        await loanPage.expectFieldError('amount', /100,000.*1,000,000/);
        await loanPage.expectResultsHidden();
    });

    test('TC-LOAN-007 — loan amount above maximum is rejected', async ({ loanPage }) => {
        await loanPage.calculate({ amount: 1000001, rate: 5 });
        await loanPage.expectFieldError('amount', /100,000.*1,000,000/);
        await loanPage.expectResultsHidden();
    });

    test('TC-LOAN-008 — interest rate below minimum is rejected', async ({ loanPage }) => {
        await loanPage.calculate({ amount: 200000, rate: 0.05 });
        await loanPage.expectFieldError('rate', /0\.1.*30\.0/);
        await loanPage.expectResultsHidden();
    });

    test('TC-LOAN-009 — interest rate above maximum is rejected', async ({ loanPage }) => {
        await loanPage.calculate({ amount: 200000, rate: 30.1 });
        await loanPage.expectFieldError('rate', /0\.1.*30\.0/);
        await loanPage.expectResultsHidden();
    });

    test('TC-LOAN-010 — non-numeric loan amount is rejected', async ({ loanPage }) => {
        await loanPage.setAmountRaw('abc');
        await loanPage.rateInput.fill('5');
        await loanPage.calculateButton.click();
        await loanPage.expectFieldError('amount', /100,000.*1,000,000/);
        await loanPage.expectResultsHidden();
    });

    test('TC-LOAN-011 — final balance is zero', async ({ loanPage }) => {
        await loanPage.calculate({ amount: 250000, rate: 7.5 });
        const finalBalance = await loanPage.getFinalBalance();
        expect(parseAmount(finalBalance)).toBeCloseTo(0, 1);
    });

    test('TC-LOAN-012 — sum of principal column equals loan amount', async ({ loanPage }) => {
        await loanPage.calculate({ amount: 200000, rate: 5 });
        const total = await loanPage.getTotalPrincipal();
        expect(total).toBeCloseTo(200000, 0);
    });

    test('TC-LOAN-014 — second calculation replaces the previous schedule', async ({ loanPage }) => {
        await loanPage.calculate({ amount: 200000, rate: 5 });
        await expect(loanPage.scheduleRows).toHaveCount(60);

        await loanPage.calculate({ amount: 500000, rate: 10 });
        await expect(loanPage.scheduleRows).toHaveCount(60);

        const firstRowPayment = await loanPage.getCell(0, 'payment');
        expect(firstRowPayment).toMatch(/\$10,62\d\.\d\d/);
    });

    test('TC-LOAN-015 — unauthenticated access is redirected to login', async ({ page }) => {
        await page.evaluate(() => localStorage.clear());
        await page.goto('/loan.html');
        await expect(page).toHaveURL(/login\.html/);
    });

    test('TC-LOAN-016 — sign out clears the session and redirects to login', async ({ loanPage, page }) => {
        await expect(loanPage.userInfo).not.toHaveText(/^$/);
        await loanPage.signOut();
        await expect(page).toHaveURL(/login\.html/);

        await page.goto('/loan.html');
        await expect(page).toHaveURL(/login\.html/);
    });
});