import { Page } from "@playwright/test";
import { BasePage } from "./base-page1";

export class LoginPage extends BasePage {
  xpathUsername = "#dashboard";
  xpathPassword = "#dashboard";
  xpathBtnLogin = "#dashboard";

  constructor(page: Page) {
    super(page);
  }

  async navigateToLoginPage() {
    await this.navigateTo("url_login_in");
  }

  async fillUsername(username: string) {
    await this.page.locator(this.xpathUsername).fill(username);
  }

  async fillPassword(password: string) {
    await this.page.locator(this.xpathPassword).fill(password);
  }

  async clickBtnLogin() {
    await this.page.locator(this.xpathBtnLogin).click();
  }

  async login(username: string, password: string) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickBtnLogin();
  }
}
