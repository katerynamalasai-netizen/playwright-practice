import { Locator, Page } from '@playwright/test';

export default class ProfilePage {
    public readonly page: Page;
    public readonly profileName: Locator;

    constructor(page: Page) {
        this.page = page;
        this.profileName = page.locator('.profile_name');
    }

    async openPage() {
        await this.page.goto('/panel/profile');
    }
}