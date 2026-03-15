import { Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class HomePage extends BasePage {
    readonly navigationBarLoc: Locator;
    readonly searchBarLoc: Locator;

    constructor(page: Page) {
        super(page);
    }
}