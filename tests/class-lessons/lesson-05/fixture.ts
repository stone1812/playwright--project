import { test as base } from '@playwright/test';
import { loadMergedConfig } from '@utils/conf';

export const test = base.extend<{ myFixture: string, conf: Record<string, any> }>({
    myFixture: async ({ }, use) => {
        console.log('Setup from fixture');
        let a = 10;
        a++;

        await use("phong's fixture");

        console.log('Teardown from fixture');
        console.log(a);
    },

    conf: async ({ }, use, testInfo) => {
        const testFilePath = testInfo.file;

        // Lấy caseId từ tag đầu tiên, ví dụ: @TC001
        let caseId = testInfo?.tags?.[0];
        if (!caseId) {
            throw new Error(
                `Cannot determine caseId from test tags. ` +
                `Hãy thêm tag @CASE_ID vào test. Test: "${testInfo.title}"`
            );
        }
        caseId = caseId.replace("@", "");

        // Lấy tên môi trường từ biến ENV, mặc định là 'dev'
        const env = process.env.ENV || "dev";

        const conf = loadMergedConfig(testFilePath, caseId, env);
        await use(conf);
    }
});