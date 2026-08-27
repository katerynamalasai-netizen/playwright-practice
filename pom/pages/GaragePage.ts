import { Locator, Page } from '@playwright/test';

export default class GaragePage {
    public readonly page: Page;
    public readonly pageHeader: Locator;
    public readonly addCarButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageHeader = page.locator('h1', { hasText: 'Garage' });
        this.addCarButton = page.locator('button.btn-primary', { hasText: 'Add car' });
    }

    async openPage() {
        await this.page.goto('/panel/garage');
    }
}