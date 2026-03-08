import { test, expect } from '@playwright/test';
// import { LoginPage } from '../../../src/pages/02-new-way/login.page';
import { LoginPage } from '@pages/02-new-way/login.page';

test.describe('Register Page Tests', () => {
    test("Demo use navigation", async ({ page }) => {
        const loginPage = new LoginPage(page);
        const dashboardPage = await loginPage.login("sample", "sample");
        // dashboardPage.action
    });
});
