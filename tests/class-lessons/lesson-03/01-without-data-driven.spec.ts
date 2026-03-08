import { test, expect } from '@playwright/test';

// test.describe("Simple test cases driven", async () => {
//     test("Test 1: Test page User registration", async ({ page }) => {
//         await page.goto("https://material.playwrightvn.com/01-xpath-register-page.html");
//         await expect(page.getByRole("heading")).toHaveText("User Registration");
//     });

//     test("Test 2: Test page Product page", async ({ page }) => {
//         await page.goto("https://material.playwrightvn.com/02-xpath-product-page.html");
//         await expect(page.getByRole("heading", { level: 1 })).toHaveText("Simple E-commerce");
//     })

//     test("Test 1: Test page Todo page", async ({ page }) => {
//         await page.goto("https://material.playwrightvn.com/03-xpath-todo-list.html");
//         await expect(page.getByRole("heading")).toHaveText("To-Do List");
//     })
// });

test.describe("Simple test cases driven", async () => {
    const testData = [
        {
            id: 1,
            name: "User registration",
            url: "https://material.playwrightvn.com/01-xpath-register-page.html",
            expect: "User Registration",
        },
        {
            id: 3,
            name: "Todo page",
            url: "https://material.playwrightvn.com/03-xpath-todo-list.html",
            expect: "To-Do List",
        },
    ];

    testData.forEach(item => {
        test(`Test ${item.id}: Test page ${item.name}`, async ({ page }) => {
            await page.goto(item.url);

            let headingLoc = page.getByRole("heading");
            await expect(headingLoc).toHaveText(item.expect);
        });
    });

    // {
    //         id: 2,
    //         name: "Product page",
    //         url: "",
    //         headingLevel: 1,
    //         expect: "Simple E-commerce",
    //     },

    test(`Test 2: Test page Product Page`, async ({ page }) => {
        await page.goto("https://material.playwrightvn.com/02-xpath-product-page.html");

        let headingLoc = page.getByRole("heading", { level: 1});
        await expect(headingLoc).toHaveText("Simple E-commerce");
    })
});
