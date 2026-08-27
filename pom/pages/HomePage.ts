import { Locator, Page } from '@playwright/test';

export default class HomePage {
    public readonly page: Page;
    public readonly signInButton: Locator;
    public readonly registrationButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.signInButton = page.locator('.header_signin');
        this.registrationButton = page.getByRole('button', { name: 'Registration' });
    }

    async openPage() {
        await this.page.goto('/');
    }

    async openSignInForm() {
        await this.signInButton.click();
    }

    async openSignUpForm() {
        await this.signInButton.click();
        await this.registrationButton.click();
    }
}