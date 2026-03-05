import { test, expect, messages } from '../../fixture/fixture';

test.describe('Logout Tests', async() => {
    test('TC-Verify logout succesfully', async ({ loginPage, secureAreaPage, page }) => {
        await expect(page).toHaveURL('/secure');
        await secureAreaPage.clickLogoutButton();
        await expect(page).toHaveURL('/login');
        await expect(loginPage.flashMessage).toContainText(messages.logoutMessage);
    }); 
})