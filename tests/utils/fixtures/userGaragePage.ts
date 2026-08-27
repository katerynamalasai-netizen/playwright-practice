import { test as base } from '@playwright/test';
import GaragePage from '../../../pom/pages/GaragePage';

export const test = base.extend<{ userGaragePage: GaragePage }>({
    storageState: '.auth/userState.json',

    userGaragePage: async ({ page }, use) => {
        const garagePage = new GaragePage(page);
        await garagePage.openPage();

        await use(garagePage);
    },
});

export { expect } from '@playwright/test';