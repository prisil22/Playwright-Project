import { test, expect } from '../../fixture/fixture';

test.describe('Usability Tests', async () => {
    test('Verify correct focus navigation using the Tab key', async ({ loginPage, page }) => {
        await loginPage.usernameInput.click();
        await page.keyboard.press('Tab');
        await expect(loginPage.passwordInput).toBeFocused();
        await page.keyboard.press('Tab');
        await expect(loginPage.loginButton).toBeFocused();
    });
})