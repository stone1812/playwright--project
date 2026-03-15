import { test } from "./fixture";

test.describe("Simple test cases ", async () => {
    test("Test 1: Custom fixture", async ({ page, myFixture }) => {
        console.log("Step 1: Do something");
        console.log("Step 2: Do something");
        console.log("Step 3: Do something");
    });

    test("Test 2: Custom fixture", async ({ page }) => {
        console.log("Step 1: Do something");
        console.log("Step 2: Do something");
        console.log("Step 3: Do something");
    });
});