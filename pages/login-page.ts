import { test, Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly flashMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('button[type="submit"]');
        this.flashMessage = page.locator('#flash');
    }

    async navigateToLoginPage() {
        await test.step('Navigating to Login Page', async() => {
            await this.page.goto('/login');
        })
    }

    async fillUsernameInput(username: string) {
        await test.step('Filling the Username Input', async() => {
            await this.usernameInput.fill(username);
        })
    }

    async fillPasswordInput(password: string) {
         await test.step('Filling the Password Input', async() => {
            await this.passwordInput.fill(password);
        })
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }
    
    async fillLoginForm(username: string, password: string) {
        await this.fillUsernameInput(username);
        await this.fillPasswordInput(password);
        await this.clickLoginButton();
    }   

    async navigateSecureArea() {
        await test.step('Navigating to Secure Area', async() => {
            await this.page.goto('/secure');
        })
    }
}