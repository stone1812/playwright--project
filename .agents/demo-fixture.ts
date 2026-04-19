```javascript
import { test } from "@playwright/test";

const testExtend = test.extend({
  dashboard: async({ page }, use) => {
    //beforeEach
    console.log("Login");
    //use
    await use(page);
    //afterEach
    console.log("Clean data");
  }
});

export { testExtend };

