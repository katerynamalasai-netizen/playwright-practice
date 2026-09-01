import { test, expect } from '@playwright/test';
import ProfilePage from '../pom/pages/ProfilePage';

const MOCKED_USER = {
    userId: 384709,
    photoFilename: 'default-user.png',
    name: 'Mocked',
    lastName: 'User',
};

test.describe('Profile Page', () => {
    test.use({ storageState: '.auth/userState.json' });

    let profilePage: ProfilePage;

    test.beforeEach(async ({ page }) => {
        profilePage = new ProfilePage(page);
    });

    test('should display mocked user data on the profile page', async ({ page }) => {
        await page.route('**/api/users/profile', async route => {
            const response = await route.fetch();
            const json = await response.json();

            json.data = MOCKED_USER;

            await route.fulfill({ response, json });
        });

        await profilePage.openPage();

        await expect(profilePage.profileName).toHaveText(`${MOCKED_USER.name} ${MOCKED_USER.lastName}`);
    });
});