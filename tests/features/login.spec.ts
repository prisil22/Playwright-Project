
import { test, expect, users, messages} from '../../fixture/fixture';

test.describe('Login Tests', () => {
    test('Verify successful login', async ({ loginPage, page }) => {
        await loginPage.fillLoginForm(users.validUser.username, users.validUser.password);
        await expect(page).toHaveURL('/secure');
        await expect(loginPage.flashMessage).toContainText(messages.loginMessage)
    });

    test('Verify login with invalid username', async ({ loginPage, page }) => {
        await loginPage.fillLoginForm(users.invalidUsername.username, users.invalidUsername.password);
        await expect(page).toHaveURL('/login');
        await expect(loginPage.flashMessage).toContainText(messages.invalidUsernameMesage);
    });

    test('Verify login with invalid password', async ({ loginPage,page }) => {
        await loginPage.fillLoginForm(users.invalidPassword.username, users.invalidPassword.password);
        await expect(page).toHaveURL('/login');
        await expect(loginPage.flashMessage).toContainText(messages.invalidPasswordMessage);
    });
});