# Overview
Help me build a skill called "playwright-project-setup". This skill will be used to set up a new Playwright project.

# Requirements
This skill contains 6 steps:
1. Check if project is initialized or not. If not, we should run `npm init -y playwright@latest`
2. Ask user for module structure, this will be used when we create the folder structure. The module structure is as follows:

For example, user has two modules: storefront, dashboard

```
src/
    data/
        global.json
    pages/
        storefront/
        dashboard/
    components/
    utils/
    fixtures
        conf.ts
tests/
    storefront/
    dashboard/
    api/
tsconfig.json
playwright.config.ts
```

3. Modify default config:
- For the file playwright.config.ts. Remove all the project, just leave chromium left.
- For the file tsconfig.json, config the alias for src folder to @src, tests folder to @tests, fixtures folder to @fixtures, components folder to @components, utils folder to @utils, pages folder to @pages, data folder to @data.

For example:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "resolveJsonModule": true,
    "esModuleInterop": true,
    "baseUrl": ".",
    "paths": {
      "@data/*": ["src/data/*"],
      "@fixtures/*": ["src/fixtures/*"],
      "@pages/*": ["src/pages/*"],
      "@dashboard*": ["src/pages/dashboard/*"],
      "@storefront*": ["src/pages/storefront/*"],
      "@types/*": ["src/types/*"],
      "@utils/*": ["src/utils/*"]
    }
  }
}
```

4. Ask user for the report type they want: html, slack, discord, team, telegram or something else. Create fixture, utils, data file
- For utils
```typescript
import path from "path";
import fs from "fs";
import merge from "lodash.merge";

/**
 * Loads and merges configuration from multiple levels:
 * 1. Global common config (src/data/global.json → common.suite_config)
 * 2. Global env-specific config (src/data/global.json → by_env.[env].suite_config)
 * 3. Local common suite config (test-name.json → common.suite_config)
 * 4. Local common case config (test-name.json → common.case_config.[caseId])
 * 5. Local env suite config (test-name.json → by_env.[env].suite_config)
 * 6. Local env case config (test-name.json → by_env.[env].case_config.[caseId])
 *
 * Priority increases from 1 → 6 (later overrides earlier).
 */
export const loadMergedConfig = (
    testFilePath: string,
    caseId: string,
    env: string
): any => {
    // ── 1. Load global config ──
    let globalCommonConf: Record<string, any> = {};
    let globalByEnvConf: Record<string, any> = {};

    const globalDataFile = path.join("src/data", "global.json");
    if (fs.existsSync(globalDataFile)) {
        const globalData = JSON.parse(fs.readFileSync(globalDataFile, "utf-8"));
        globalCommonConf = globalData?.common?.suite_config || {};
        globalByEnvConf = globalData?.by_env?.[env]?.suite_config || {};
    }

    // ── 2. Load local config (same name as the test file, .json extension) ──
    const testDir = path.dirname(testFilePath);
    const testBase = path.basename(testFilePath, ".spec.ts");
    const jsonFile = path.join(testDir, `${testBase}.json`);

    let commonSuiteConf: Record<string, any> = {};
    let commonCaseConf: Record<string, any> = {};
    let envSuiteConf: Record<string, any> = {};
    let envCaseConf: Record<string, any> = {};

    if (fs.existsSync(jsonFile)) {
        const configRaw = JSON.parse(fs.readFileSync(jsonFile, "utf-8"));
        commonSuiteConf = configRaw?.common?.suite_config || {};
        commonCaseConf = configRaw?.common?.case_config?.[caseId] || {};
        envSuiteConf = configRaw?.by_env?.[env]?.suite_config || {};
        envCaseConf = configRaw?.by_env?.[env]?.case_config?.[caseId] || {};
    }

    // ── 3. Merge in priority order (later overrides earlier) ──
    const merged = {};
    merge(merged, globalCommonConf);
    merge(merged, globalByEnvConf);
    merge(merged, commonSuiteConf);
    merge(merged, commonCaseConf);
    merge(merged, envSuiteConf);
    merge(merged, envCaseConf);

    if (Object.keys(merged).length === 0) {
        throw new Error(
            `No config found for case '${caseId}' in file ${jsonFile} (env: ${env})`
        );
    }

    return merged;
};
```
- For fixture:
```typescript
import { test as base } from '@playwright/test';
import { loadMergedConfig } from '../utils/conf';

/**
 * Playwright fixture: conf
 * Loads and merges config for each test based on test file, caseId (from @tag), and env.
 * 
 * Usage:
 *   import { test, expect } from '@fixtures/conf.fixture';
 *   test('my test @CASE_01', async ({ conf }) => {
 *     console.log(conf.username, conf.password);
 *   });
 */
export const test = base.extend<{ conf: any }>({
    conf: async ({}, use: any, testInfo: any) => {
        // Get test file path
        const testFilePath = testInfo.file;

        // Get caseId from test tag (e.g., @CREATE_01)
        let caseId = testInfo?.tags?.[0];
        if (!caseId) {
            throw new Error('Cannot determine caseId from test tags. Add a tag like @CASE_ID to your test: ' + testInfo.title);
        }

        // Remove @ prefix
        caseId = caseId.replace('@', '');

        // Get env from process.env or default to 'dev'
        const env = process.env.ENV || 'dev';

        // Load merged config
        const conf = loadMergedConfig(testFilePath, caseId, env);
        await use(conf);
    },
});

export { expect } from "@playwright/test";
```

- For the data/global.json
```json
{
    "common": {
        "suite_config": {}
    },
    "by_env": {
        "dev": {
            "suite_config": {
                
            }
        },
        "prod": {
            "suite_config": {
                "base_url": "https://e-commerce.betterbytesvn.com",
                "admin_url": "https://e-commerce.betterbytesvn.com/wp-admin",
                "username": "pwa_student",
                "password": "e9mmPlqvT0D07bSLHydmijTn"
            }
        }
    }
}
```
- Create the report file

5. Create readme, conventions for project. Document will be saved in docs/ folder, markdown format.

# Golden rules
- Always use typescript
- Always move data, base_url to config.
- If something you don't understand or you need more information, please ask me. Don't assume.
