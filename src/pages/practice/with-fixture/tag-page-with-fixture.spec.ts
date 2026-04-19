import { test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  console.log("Login");
});

test.afterEach(async ({ page }) => {
  console.log("Clean data");
});

test("Tag page", async () => {
  console.log("Click menu Tag Page");
  console.log("Verify title Tag Page");
});
