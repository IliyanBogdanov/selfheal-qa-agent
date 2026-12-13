import { defineConfig } from "@playwright/test";

const port = Number(process.env.PORT ?? 3000);

export default defineConfig({
  testDir: "tests",
  timeout: 15_000,
  expect: { timeout: 3_000 },
  use: { baseURL: `http://127.0.0.1:${port}`, trace: "retain-on-failure" },
  webServer: { command: "npm run app", url: `http://127.0.0.1:${port}`, reuseExistingServer: false },
});
