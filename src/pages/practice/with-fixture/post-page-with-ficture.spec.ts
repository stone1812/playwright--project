import { testExtend } from "../fixture/demo-fixture";

// testExtend.beforeEach(async ({ page }) => {
//   console.log("Login");
// });

// testExtend.afterEach(async ({ page }) => {
//   console.log("Clean data");
// });

testExtend("Post page", async ({ dashboard }) => {
  console.log("Click menu Post Page");
  console.log("Verify title Post Page");
});
