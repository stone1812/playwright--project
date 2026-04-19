import { test, expect } from "@playwright/test";
import { RegisterPage } from "../../src/pages/practice/register-page";

let date = "2024-08-16";
let username = "Playwright Viet Nam";
let email = "playwrightvietnam@gmail.com";
let description = "Đây là lớp Playwright K8";

test("Exercise 1: Register Page", async ({ page }) => {
  let registerPage = new RegisterPage(page);

  await test.step("Truy cập trang Register Page", async () => {
    await registerPage.goToRegisterPage();
  });

  await test.step("Nhập đầy đủ các thông tin, click button register", async () => {
    // fill info
    await registerPage.fillUsername(username);
    await registerPage.fillEmail(email);
    await registerPage.checkGender("Female");
    await registerPage.checkHobbies("cooking");
    await registerPage.selectInterests("music");
    await registerPage.selectCountry("usa");
    await registerPage.chooseFile("test-data/vsc.jpg");
    await registerPage.fillDateOfBirth(date);
    await registerPage.fillBiography(description);
    await registerPage.checkNewsletter();

    // click button register
    await registerPage.clickBtnRegister();
  });

  await test.step("Kiểm tra nội dung đã đăng kí ở bảng là đúng", async () => {
    const userInfo = await registerPage.getInfoNewestInTable();
    const actualUsername = userInfo.username;
    const actualEmail = userInfo.email;
    const actualInformation = userInfo.infomation;
    // verify username
    expect(actualUsername).toBe(username);
    // verify email
    expect(actualEmail).toBe(email);
    // verify information
    expect(actualInformation).toContain("female");
    expect(actualInformation).toContain("cooking");
    expect(actualInformation).toContain("usa");
    expect(actualInformation).toContain(date);
    expect(actualInformation).toContain(description);
    expect(actualInformation).toContain("Yes");
  });
});
