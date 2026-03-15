import { Page } from "@playwright/test";

export class BasePage {
    page: Page
    
    constructor(page: Page) {
        this.page = page;
    }

    method1() {

    }

    method2() {

    }
}