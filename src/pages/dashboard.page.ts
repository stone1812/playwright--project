import { Locator, Page } from '@playwright/test'
import { LoginPage } from './login.page';
import { CardComponent } from './03-component/components/03-card.component';

export class DashboardPage extends LoginPage {
    readonly headingLoc: Locator;
    private card: CardComponent;

    constructor(page: Page) {
        super(page);
        this.headingLoc = page.locator("#heading-dashboard");
        this.card = new CardComponent(page.locator("#card"), "dashboard")
    }
}