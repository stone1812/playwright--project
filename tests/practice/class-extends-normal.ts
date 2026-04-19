/*
Ví dụ: khởi tạo class BasePage:
- Gồm 2 thuộc tính: page, xpathDashboard
- 1 method: navigateTo
*/

// import { Page } from "@playwright/test";

class BasePage {
  // thuoc tinh
  //   page: Page;
  xpathDashboard = "#dashboard";

  // ham khoi tao
  constructor() {
    // this.page = page;
  }

  // method
  async navigateTo(url: string) {
    // code here
  }
}

class LoginPage extends BasePage {
  xpathDashboard = "#dashboard";
  constructor() {
    super();
  }
}

const loginPage = new LoginPage();
console.log(loginPage.xpathDashboard);
