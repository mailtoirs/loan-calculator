import { expect } from '@playwright/test';
import { BasePage } from './base.page.js';

const SCHEDULE_COLUMNS = {
    month: 0,
    date: 1,
    payment: 2,
    principal: 3,
    interest: 4,
    balance: 5
};

export class LoanPage extends BasePage {
    constructor(page) {
        super(page);
        this.amountInput = page.getByLabel(/Loan Amount/);
        this.rateInput = page.getByLabel(/Annual Interest Rate/);
        this.calculateButton = page.getByRole('button', { name: 'Calculate' });
        this.results = page.locator('#results');
        this.summary = page.locator('#summary');
        this.scheduleRows = page.locator('#schedule-body tr');
        this.userInfo = page.locator('#user-info');
        this.logoutButton = page.getByRole('button', { name: 'Sign out' });
        this.errors = {
            amount: page.locator('#err-amount'),
            rate: page.locator('#err-rate')
        };
    }

    async goto() {
        await this.page.goto('/loan.html');
    }

    async calculate({ amount, rate }) {
        await this.amountInput.fill(String(amount));
        await this.rateInput.fill(String(rate));
        await this.calculateButton.click();
    }

    async setAmountRaw(value) {
        await this.amountInput.evaluate((el, v) => {
            el.value = v;
            el.dispatchEvent(new Event('input', { bubbles: true }));
        }, value);
    }

    async expectFieldError(field, message) {
        await expect(this.errors[field]).toHaveText(message);
    }

    async expectResultsVisible() {
        await expect(this.results).toBeVisible();
    }

    async expectResultsHidden() {
        await expect(this.results).toBeHidden();
    }

    async getRowCount() {
        return this.scheduleRows.count();
    }

    async getCell(rowIndex, column) {
        const idx = SCHEDULE_COLUMNS[column];
        const cell = this.scheduleRows.nth(rowIndex).locator('td').nth(idx);
        return (await cell.textContent())?.trim() ?? '';
    }

    async getFinalBalance() {
        const count = await this.getRowCount();
        return this.getCell(count - 1, 'balance');
    }

    async getTotalPrincipal() {
        const count = await this.getRowCount();
        let total = 0;
        for (let i = 0; i < count; i++) {
            const txt = await this.getCell(i, 'principal');
            total += parseAmount(txt);
        }
        return total;
    }

    async signOut() {
        await this.logoutButton.click();
        await expect(this.page).toHaveURL(/login\.html/);
    }
}

export function parseAmount(text) {
    if (!text) return NaN;
    const cleaned = text.replace(/[^0-9.-]/g, '');
    return parseFloat(cleaned);
}