import { test, expect } from '@playwright/test';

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

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.locator('.header_signin').click();
        await page.getByRole('button', { name: 'Registration' }).click();
    });

    test('Registration with valid credentials', async ({ page }) => {
        await page.locator('#signupName').fill(USER.name);
        await page.locator('#signupLastName').fill(USER.lastName);
        await page.locator('#signupEmail').fill(generateEmail());
        await page.locator('#signupPassword').fill(USER.password);
        await page.locator('#signupRepeatPassword').fill(USER.password);
        await page.getByRole('button', { name: 'Register' }).click();

        await expect(page).toHaveURL(/\/panel\/garage/);
        await expect(page.locator('h1', { hasText: 'Garage' })).toBeVisible();
    });

    test('Registration without name', async ({ page }) => {
        await page.locator('#signupName').focus();
        await page.locator('#signupLastName').focus();

        await expect(page.getByText('Name required')).toBeVisible();
        await expect(page.locator('#signupName')).toHaveCSS('border-color', RED_BORDER);
    });

    test('Registration with invalid name', async ({ page }) => {
        await page.locator('#signupName').fill('Кейт123');
        await page.locator('#signupLastName').focus();

        await expect(page.getByText('Name is invalid')).toBeVisible();
        await expect(page.locator('#signupName')).toHaveCSS('border-color', RED_BORDER);
    });

    test('Registration with too short name', async ({ page }) => {
        await page.locator('#signupName').fill('K');
        await page.locator('#signupLastName').focus();

        await expect(page.getByText('Name has to be from 2 to 20 characters long')).toBeVisible();
    });

    test('Registration without last name', async ({ page }) => {
        await page.locator('#signupLastName').focus();
        await page.locator('#signupEmail').focus();

        await expect(page.getByText('Last name required')).toBeVisible();
        await expect(page.locator('#signupLastName')).toHaveCSS('border-color', RED_BORDER);
    });

    test('Registration with invalid email', async ({ page }) => {
        await page.locator('#signupEmail').fill('aqa-kate@test');
        await page.locator('#signupPassword').focus();

        await expect(page.getByText('Email is incorrect')).toBeVisible();
        await expect(page.locator('#signupEmail')).toHaveCSS('border-color', RED_BORDER);
    });

    test('Registration with invalid password', async ({ page }) => {
        await page.locator('#signupPassword').fill('test');
        await page.locator('#signupRepeatPassword').focus();

        await expect(
            page.getByText(
                'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
            )
        ).toBeVisible();
    });

    test('Registration with different passwords', async ({ page }) => {
        await page.locator('#signupPassword').fill(USER.password);
        await page.locator('#signupRepeatPassword').fill('Test_456');
        await page.locator('#signupName').focus();

        await expect(page.getByText('Passwords do not match')).toBeVisible();
    });

    test('Register button is disabled with empty form', async ({ page }) => {
        await expect(page.getByRole('button', { name: 'Register' })).toBeDisabled();
    });
});