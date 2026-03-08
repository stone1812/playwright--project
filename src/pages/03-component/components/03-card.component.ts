import { Locator } from "@playwright/test";

export class CardComponent {
    readonly iconLoc: Locator;
    readonly titleLoc: Locator;
    readonly valueLoc: Locator;
    readonly pageName: string;

    constructor(readonly root: Locator, pageName: string) {
        this.iconLoc = root.locator("#fbLink");
        this.titleLoc = root.locator("#xLink");
        this.valueLoc = root.locator("#linkedInLink");
        this.pageName = pageName
    }

    get valueText() {
        return {
            byText: (value: string) => {
                if (this.pageName === 'dashboard') {
                    return 'special';
                }

                return this.root.getByText(value)
            }
        }
    }
}