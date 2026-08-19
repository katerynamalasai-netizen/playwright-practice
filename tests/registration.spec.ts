import { test, expect } from '@playwright/test';
import HomePage from '../pom/pages/HomePage';
import SignUpForm from '../pom/forms/SignUpForm';
import GaragePage from '../pom/pages/GaragePage';

const RED_BORDER = 'rgb(220, 53, 69)';

const USER = {
    name: 'Kate',
    lastName: 'Malasai',
    password: 'Test_123',
};

function generateEmail() {
    return `aqa-kate${Date.now()}@test.com`;
}

test.describe('Registration Form', () => {
    let homePage: HomePage;
    let signUpForm: SignUpForm;
    let garagePage: GaragePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        signUpForm = new SignUpForm(page);
        garagePage = new GaragePage(page);

        await homePage.openPage();
        await homePage.openSignUpForm();
    });

    test('Registration with valid credentials', async () => {
        await signUpForm.register(USER.name, USER.lastName, generateEmail(), USER.password);

        await expect(garagePage.pageHeader).toBeVisible();
    });

    test('Registration without name', async () => {
        await signUpForm.triggerValidationError(signUpForm.nameField);

        await expect(signUpForm.getErrorMessage('Name required')).toBeVisible();
        await expect(signUpForm.nameField).toHaveCSS('border-color', RED_BORDER);
    });

    test('Registration with invalid name', async () => {
        await signUpForm.fillName('Кейт123');
        await signUpForm.lastNameField.focus();

        await expect(signUpForm.getErrorMessage('Name is invalid')).toBeVisible();
        await expect(signUpForm.nameField).toHaveCSS('border-color', RED_BORDER);
    });

    test('Registration with too short name', async () => {
        await signUpForm.fillName('K');
        await signUpForm.lastNameField.focus();

        await expect(
            signUpForm.getErrorMessage('Name has to be from 2 to 20 characters long')
        ).toBeVisible();
    });

    test('Registration without last name', async () => {
        await signUpForm.triggerValidationError(signUpForm.lastNameField);

        await expect(signUpForm.getErrorMessage('Last name required')).toBeVisible();
        await expect(signUpForm.lastNameField).toHaveCSS('border-color', RED_BORDER);
    });

    test('Registration with invalid email', async () => {
        await signUpForm.fillEmail('aqa-kate@test');
        await signUpForm.passwordField.focus();

        await expect(signUpForm.getErrorMessage('Email is incorrect')).toBeVisible();
        await expect(signUpForm.emailField).toHaveCSS('border-color', RED_BORDER);
    });

    test('Registration with invalid password', async () => {
        await signUpForm.fillPassword('test');
        await signUpForm.repeatPasswordField.focus();

        await expect(
            signUpForm.getErrorMessage(
                'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
            )
        ).toBeVisible();
    });

    test('Registration with different passwords', async () => {
        await signUpForm.fillPassword(USER.password);
        await signUpForm.fillRepeatPassword('Test_456');
        await signUpForm.nameField.focus();

        await expect(signUpForm.getErrorMessage('Passwords do not match')).toBeVisible();
    });

    test('Register button is disabled with empty form', async () => {
        await expect(signUpForm.registerButton).toBeDisabled();
    });
});