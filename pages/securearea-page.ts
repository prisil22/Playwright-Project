import { Page, Locator } from '@playwright/test';

export class SecureAreaPage {
    readonly page: Page;
    readonly logoutButton: Locator;
    readonly flashMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.flashMessage = page.locator('#flash');
        this.logoutButton = page.locator('a[href="/logout"]');
    }

    async clickLogoutButton() {
        await this.logoutButton.click();
    }
}