import { test, expect } from './utils/fixtures/userGaragePage';

test.describe('Garage Page', () => {

    test('should open garage page for the authenticated user', async ({ userGaragePage }) => {
        await expect(userGaragePage.pageHeader).toBeVisible();
    });

    test('should display Add car button', async ({ userGaragePage }) => {
        await expect(userGaragePage.addCarButton).toBeVisible();
    });
});