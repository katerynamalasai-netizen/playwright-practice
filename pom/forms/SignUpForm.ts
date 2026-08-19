import { Locator, Page } from '@playwright/test';

export default class SignUpForm {
    public readonly page: Page;
    public readonly nameField: Locator;
    public readonly lastNameField: Locator;
    public readonly emailField: Locator;
    public readonly passwordField: Locator;
    public readonly repeatPasswordField: Locator;
    public readonly registerButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nameField = page.locator('#signupName');
        this.lastNameField = page.locator('#signupLastName');
        this.emailField = page.locator('#signupEmail');
        this.passwordField = page.locator('#signupPassword');
        this.repeatPasswordField = page.locator('#signupRepeatPassword');
        this.registerButton = page.getByRole('button', { name: 'Register' });
    }

    async fillName(name: string) {
        await this.nameField.fill(name);
    }

    async fillLastName(lastName: string) {
        await this.lastNameField.fill(lastName);
    }

    async fillEmail(email: string) {
        await this.emailField.fill(email);
    }

    async fillPassword(password: string) {
        await this.passwordField.fill(password);
    }

    async fillRepeatPassword(password: string) {
        await this.repeatPasswordField.fill(password);
    }

    async clickRegisterButton() {
        await this.registerButton.click();
    }

    async register(name: string, lastName: string, email: string, password: string) {
        await this.fillName(name);
        await this.fillLastName(lastName);
        await this.fillEmail(email);
        await this.fillPassword(password);
        await this.fillRepeatPassword(password);
        await this.clickRegisterButton();
    }

    async triggerValidationError(field: Locator) {
        await field.focus();
        await field.blur();
    }

    getErrorMessage(text: string): Locator {
        return this.page.getByText(text);
    }
}