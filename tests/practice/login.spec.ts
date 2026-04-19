import { test } from "@playwright/test";
import { LoginPage } from "./class-extends";

test("test dashboard", async ({ page }) => {
  const loginPage = new LoginPage(page);
  console.log(loginPage.xpathDashboard); // ✅ In ra: #dashboard
  await loginPage.navigateTo("https://example.com");
});
