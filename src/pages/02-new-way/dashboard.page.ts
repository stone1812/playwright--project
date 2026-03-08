import { Locator, Page } from '@playwright/test'
import { LoginPage } from './login.page';

export class DashboardPage {
    readonly headingLoc: Locator;

    constructor(readonly page: Page) {
        this.headingLoc = page.locator("#heading-dashboard");
    }
}