import { Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";
import { DashboardPage } from "@pages/04-answer/my-account/dashboard.page";
import { DownloadPage } from "@pages/04-answer/my-account/download.page";
import { OrderPage } from "@pages/04-answer/my-account/order.page";
import { MyAccountMenu } from "@types/my-account-menu.type";

export class MyAccountPage extends BasePage {
    readonly menuLoc: Locator;
    readonly orderLoc: Locator;

    constructor(page: Page) {
        super(page);
    }

    async click(pageName: MyAccountMenu): Promise<DashboardPage | DownloadPage | OrderPage | null> {
        switch (pageName) {
            case "dashboard":
                return new DashboardPage(this.page);
            case "download":
                return new DownloadPage(this.page);
            case "order":
                return new OrderPage(this.page);
            default:
                return null
        }
    }

    async clickMenu1(pageName: string): Promise<DashboardPage | DownloadPage | OrderPage | null> {
        switch (pageName) {
            case "dashboard":
                return new DashboardPage(this.page);
            case "download":
                return new DownloadPage(this.page);
            case "order":
                return new OrderPage(this.page);
            default:
                return null
        }
    }

    async clickDashboard(): Promise<DashboardPage> {
        return new DashboardPage(this.page);
    }

    async clickDownloadPage(): Promise<DownloadPage> {
        return new DownloadPage(this.page);
    }

    async clickOrderPage(): Promise<OrderPage> {
        return new OrderPage(this.page);
    }
}