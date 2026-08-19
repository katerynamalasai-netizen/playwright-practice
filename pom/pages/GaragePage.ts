import { Locator, Page } from '@playwright/test';

export default class GaragePage {
    public readonly page: Page;
    public readonly pageHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageHeader = page.locator('h1', { hasText: 'Garage' });
    }
}