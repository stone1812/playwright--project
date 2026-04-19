import { test as base, Page } from "@playwright/test";

// Khai báo type cho fixture
type MyFixtures = {
  dashboard: Page;
};

const testExtend = base.extend<MyFixtures>({
  dashboard: async ({ page }, use) => {
    // beforeEach
    console.log("Login");
    // use
    await use(page);
    // afterEach
    console.log("Clean data");
  },
});

export { testExtend };
