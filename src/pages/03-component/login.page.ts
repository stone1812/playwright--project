import { Locator, Page } from '@playwright/test'
import { DashboardPage } from '../dashboard.page';
import { NavigationBottomComponent } from './components/02-navigation.component';
import { LoginForm } from './components/01-form.component';
import { CardComponent } from './components/03-card.component';
export class LoginPage {
    readonly headingLoc: Locator;
    readonly navBar: NavigationBottomComponent
    readonly cardComponent: CardComponent;
    readonly loginForm: LoginForm

    constructor(readonly page: Page) {
        this.headingLoc = page.locator("#heading");
        this.navBar = new NavigationBottomComponent(page.locator("#navbar"));
        this.loginForm = new LoginForm(page.locator("#loginForm"));
        this.cardComponent = new CardComponent(page.locator("#cardComponent"));
    }

    async login(username: string, password: string) {
        // perform login....
        await this.loginForm.login(username, password);


        return new DashboardPage(this.page);
    }

    async getCardValue(value: string) {
        this.cardComponent.valueText.byText(value);
    }
}