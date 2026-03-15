import { test, expect } from '@playwright/test';
import { getConfig } from '@utils/config';

test.describe("Login success test suite", async () => { // Suite -> chứa test case cùng behaviour
    test("Test 1: Test page User registration", async ({ page }) => {
        const testDataJson = getConfig('01-test-data')
        const username = testDataJson.user;

        await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
        await page.getByLabel("Username").fill(username);
        console.log("hihi");
    });
});