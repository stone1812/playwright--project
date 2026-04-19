import { test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  console.log("Login");
});

test.afterEach(async ({ page }) => {
  console.log("Clean data");
});

test("Post page", async () => {
  console.log("Click menu Post Page");
  console.log("Verify title Post Page");
});
