import { Locator } from "@playwright/test";

export class LoginForm {
    readonly usernameLoc: Locator;
    readonly passwordLoc: Locator;
    readonly loginLoc: Locator;

    constructor(readonly locator: Locator) {
        this.usernameLoc = locator.locator("#username");
        this.passwordLoc = locator.locator("#password");
        this.loginLoc = locator.locator("#login");
    }

    async login(username: string, password: string) {
        await this.usernameLoc.fill(username);
        await this.passwordLoc.fill(password);
    }
}