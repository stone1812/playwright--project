import { test, expect } from '@playwright/test';
import { RegisterPage } from '../../../src/pages/register.page';

test.describe('Register Page Tests', () => {
    let registerPage: RegisterPage;

    test.beforeEach(async ({ page }) => {
        registerPage = new RegisterPage(page);
        await registerPage.goto();
    });

    test('should register successfully', async () => {
        await registerPage.register(
            'johndoe',
            'john@example.com',
        );
        // Assertion nằm trong test file, KHÔNG trong Page Object
        await expect(registerPage.page).toHaveURL(/success/);
    });

    test('should show error for empty fields', async () => {
        await registerPage.clickSubmit();
        // Kiểm tra validation message
    });
});
