import { Locator, Page } from "@playwright/test";
import { BasePage } from "@pages/04-answer/base.page";

export class DashboardPage extends BasePage {
    readonly navigationBarLoc: Locator;
    readonly searchBarLoc: Locator;

    constructor(page: Page) {
        super(page);
    }
}