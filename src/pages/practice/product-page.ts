import { Locator, Page } from "@playwright/test";
import { MaterialBasePage } from "./material-page";

export class ProductPage extends MaterialBasePage {
  constructor(page: Page) {
    super(page);
  }

  async gotoProductPage() {
    await this.openMaterialPage();
    await this.gotoPage("Product page");
  }

  async addProductToCart(productName: string, quantity: number) {
    await this.page
      .locator(`//div[contains(text(), '${productName}')]/following::button)`)
      .click({ clickCount: quantity });
  }

  async getInfoProductInCart(productName: string) {
    const price = await this.page
      .locator(`//td[contains(text(), '${productName}')]/following::td[1]`)
      .textContent();
    const quantity = await this.page
      .locator(`//td[contains(text(), '${productName}')]/following::td[2]`)
      .textContent();
    const total = await this.page
      .locator(`//td[contains(text(), '${productName}')]/following::td[3]`)
      .textContent();
    const infoProduct = {
      price,
      quantity,
      total,
    };
    return infoProduct;
  }
}
