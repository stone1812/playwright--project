/*
Ví dụ: khởi tạo class BasePage:
- Gồm 2 thuộc tính: page, xpathDashboard
- 1 method: navigateTo
*/

import { Page } from "@playwright/test";

export class BasePage {
  // thuoc tinh
  page: Page;
  xpathDashboard = "#dashboard";

  // ham khoi tao
  constructor(page: Page) {
    this.page = page;
  }

  // method
  async navigateTo(url: string) {
    // code here
  }
}

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }
}
