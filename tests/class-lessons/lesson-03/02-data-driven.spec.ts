import { test, expect } from '@playwright/test';
import { readCSV } from './02-readfile'
import testDataJson from '@data/00-data.json'

test.describe("Simple data driven", async () => {
    const loginData = [
        { username: 'admin', password: 'admin123', expected: 'Dashboard' },
        { username: 'user1', password: 'wrong', expected: 'Invalid credentials' },
        { username: '', password: '', expected: 'Username is required' },
    ];

    for (const data of loginData) {
        test(`Login với username="${data.username}"`, async ({ }) => {
            console.log(`Username = ${data.username}, password = ${data.password}, expected = ${data.expected}`);
        });
    }
});

test.describe("More complex data driven", async () => {
    const testData = [
        { name: "Registration page", url: "https://material.playwrightvn.com/01-xpath-register-page.html", expected: "User Registration" },
        { name: "Product page", url: "https://material.playwrightvn.com/02-xpath-product-page.html", expected: "Simple E-commerce" },
        { name: "Todo list page", url: "https://material.playwrightvn.com/03-xpath-todo-list.html", expected: "To-Do List" },
    ];

    testData.forEach(item => {
        test(`Test heading of ${item.name}`, async ({ page }) => {
            await page.goto(item.url);
            await expect(page.getByRole("heading")).toHaveText(item.expected);
        });
    });
});

test.describe("Read JSON file", async () => {
    testDataJson.forEach(item => {
        test(`Test heading of ${item.name}`, async ({ page }) => {
            await page.goto(item.url);
            await expect(page.getByRole("heading")).toHaveText(item.expected);
        });
    });
});

// test.describe("Read CSV file", async () => {
//     const testCSVData = readCSV(`tests/class-lessons/lesson-03/00-data.csv`);
//     testCSVData.forEach(item => {
//         test(`Test heading of ${item.name}`, async ({ page }) => {
//             await page.goto(item.url);
//             await expect(page.getByRole("heading")).toHaveText(item.expected);
//         });
//     });
// });