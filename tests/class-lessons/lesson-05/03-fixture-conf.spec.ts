import { test } from './fixture';

test.describe("Login success test suite", {
    tag: ["@AUTH"]
}, async () => { // Suite -> chứa test case cùng behaviour
    test("Test 1: Login success with normal user using email", {
        tag: ["@CASE_001", "@AUTH", "@UI", "@APRIL"]
    }, async ({ page, conf }) => {
        console.log(conf);
        // Data:
        // - email
        // - password: strong@Passw0rd
        // - Product: Book 01 - dev, book 03 - production
        // - Product: Book 02
    });

    test("Test 2: Login success with normal user using username", {
        tag: ["@CASE_002", "@AUTH", "@UI"]
    }, async ({ page }) => {
        // Data:
        // - username
        // - password
        // - Product: Book 10 - dev, book 30 - production
        // - Product: Book 20
    });

    test("Test 3: Login success with admin user using email", {
        tag: ["@CASE_003", "@AUTH", "@UI"]
    }, async ({ page, }) => {
        // Data:
        // - email
        // - password
    });

    test("Test 4: Login success with admin user using username", {
        tag: ["@CASE_004", "@AUTH", "@UI"]
    }, async ({ page }) => {
        // Data:
        // - username
        // - password
    });
});