import { test, expect } from '@playwright/test';

test('register successfully', async ({ page }) => {
    await page.goto('https://material.playwrightvn.com/01-xpath-register-page.html');

    // Locator nằm trực tiếp trong test -> khó bảo trì!
    await page.locator('#username').fill('johndoe');
    await page.locator('#email').fill('john@example.com');
    await page.locator('button[type="submit"]').click();
    expect(1).toEqual(2);
});

test('3 register with empty fields', async ({ page }) => {
    await page.goto('https://material.playwrightvn.com/01-xpath-register-page.html');

    // Locator bị TRÙNG LẶP ở test khác!
    await page.locator('button[type="submit"]').click();
});

test('register with empty fields', async ({ page }) => {
    await page.goto('https://material.playwrightvn.com/01-xpath-register-page.html');

    // Locator bị TRÙNG LẶP ở test khác!
    await page.locator('button[type="submit"]').click();
});

test('33 register with empty fields', async ({ page }) => {
    await page.goto('https://material.playwrightvn.com/01-xpath-register-page.html');

    // Locator bị TRÙNG LẶP ở test khác!
    await page.locator('button[type="submit"]').click();
});
