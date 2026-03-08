import { Locator } from "@playwright/test";

export class CardComponent {
    readonly iconLoc: Locator;
    readonly titleLoc: Locator;
    readonly valueLoc: Locator;

    constructor(readonly root: Locator) {
        this.iconLoc = root.locator("#fbLink");
        this.titleLoc = root.locator("#xLink");
        this.valueLoc = root.locator("#linkedInLink");
    }

    get valueText() {
        return {
            byText: (value: string) => this.root.getByText(value)
        }
    }
}