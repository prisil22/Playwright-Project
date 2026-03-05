import { test, expect, messages } from '../../fixture/fixture';


test.describe('Sessions Tests', async () => {
    test('Verify redirection to login when accesing to secure page without authentication', async ({ loginPage, page }) => {
        await loginPage.navigateSecureArea();
        await expect(page).toHaveURL('/login');
        await expect(loginPage.flashMessage).toContainText(messages.invalidSecurePageAccess);
    });
})



