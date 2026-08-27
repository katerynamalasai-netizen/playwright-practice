import { test as setup, expect } from '@playwright/test';
import HomePage from '../../pom/pages/HomePage';
import SignInForm from '../../pom/forms/SignInForm';
import GaragePage from '../../pom/pages/GaragePage';

const authFile = '.auth/userState.json';

setup('authenticate', async ({ page }) => {
    const homePage = new HomePage(page);
    const signInForm = new SignInForm(page);
    const garagePage = new GaragePage(page);

    await homePage.openPage();
    await homePage.openSignInForm();
    await signInForm.login(process.env.USER_EMAIL!, process.env.USER_PASSWORD!);

    await page.waitForURL('**/panel/garage');
    await expect(garagePage.pageHeader).toBeVisible();

    await page.context().storageState({ path: authFile });
});