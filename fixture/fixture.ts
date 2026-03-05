import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { SecureAreaPage } from '../pages/securearea-page';
 import {users, messages} from '../utils/data'

type Fixture = {
    loginPage: LoginPage;
    secureAreaPage: SecureAreaPage
};

export const test = base.extend<Fixture>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
        await use(loginPage);
    },
    secureAreaPage: async ({ page }, use) => {
        const secureAreaPage = new SecureAreaPage(page);
        const loginPage = new LoginPage(page);
        await loginPage.fillLoginForm(users.validUser.username, users.validUser.password);
        await use(secureAreaPage);
    }
});

export { users, messages }

export { expect } from '@playwright/test';