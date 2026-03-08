import { Locator, Page } from '@playwright/test'
import { LoginPage } from './login.page';

export class DashboardPage extends LoginPage {
    readonly headingLoc: Locator;

    constructor(page: Page) {
        super(page);
        this.headingLoc = page.locator("#heading-dashboard");
    }
}