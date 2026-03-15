import path from "path";
import fs from "fs";
import merge from "lodash.merge";
// Nếu tự viết: thay `merge` bằng hàm `deepMerge` ở trên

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

    // ── 2. Load local config (cùng tên với file test) ──
    // tests/class-lessons/lesson-05/03-fixture-conf.spec.ts

    const testDir = path.dirname(testFilePath); // testDir = tests/class-lessons/lesson-05/
    const testBase = path.basename(testFilePath, ".spec.ts"); // testBase = 03-fixture-conf
    const jsonFile = path.join(testDir, `${testBase}.json`); // jsonFile = tests/class-lessons/lesson-05/03-fixture-conf.json

    if (!fs.existsSync(jsonFile)) {
        throw new Error(`Config file not found: ${jsonFile}`);
    }

    const configRaw = JSON.parse(fs.readFileSync(jsonFile, "utf-8"));

    const commonSuiteConf = configRaw?.common?.suite_config || {};
    const commonCaseConf = configRaw?.common?.case_config?.[caseId] || {};
    const envSuiteConf = configRaw?.by_env?.[env]?.suite_config || {};
    const envCaseConf = configRaw?.by_env?.[env]?.case_config?.[caseId] || {};

    // ── 3. Merge theo thứ tự ưu tiên tăng dần ──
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