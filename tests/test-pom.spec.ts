import { expect, test } from "@playwright/test";
import { LoginPage } from "../src/pages/practice/login-page1";

test("Test POM", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const username = "username";
  const password = "password";

  await test.step("Navigate to login page", async () => {
    await loginPage.navigateToLoginPage();

    await loginPage.fillUsername(username);
    await loginPage.fillPassword(password);
    await loginPage.clickBtnLogin();
  });
});
