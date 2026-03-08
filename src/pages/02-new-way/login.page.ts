import { Locator, Page } from '@playwright/test'
import { DashboardPage } from '../dashboard.page';
export class LoginPage {
    readonly headingLoc: Locator;

    constructor(readonly page: Page) {
        this.headingLoc = page.locator("#heading");
    }

    async login(username: string, password: string) {
        // perform login....

        return new DashboardPage(this.page);
    }
}