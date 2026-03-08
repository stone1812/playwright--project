import { Locator } from "@playwright/test";

export class NavigationBottomComponent {
    readonly fbLink: Locator;
    readonly xLink: Locator;
    readonly linkedInLink: Locator;

    constructor(readonly locator: Locator) {
        this.fbLink = locator.locator("#fbLink");
        this.xLink = locator.locator("#xLink");
        this.linkedInLink = locator.locator("#linkedInLink");
    }
}