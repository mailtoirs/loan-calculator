import { expect } from '@playwright/test';

export class BasePage {
    constructor(page) {
        this.page = page;
        this.toastContainer = page.locator('#toast-container');
    }

    async expectToast(message, type) {
        const toast = this.page.locator('.toast', { hasText: message });
        await expect(toast).toBeVisible();
        if (type) {
            await expect(toast).toHaveClass(new RegExp(`\\b${type}\\b`));
        }
    }

    async expectPath(re) {
        await expect(this.page).toHaveURL(re);
    }

    async expectNoToast(message) {
        const toast = this.page.locator('.toast', { hasText: message });
        await expect(toast).toHaveCount(0);
    }
}