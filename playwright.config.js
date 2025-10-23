import { defineConfig } from "@playwright/test";

export default defineConfig({
  testMatch: [
    'steps/**',
    // 'automation-newt25/**/*.spec.js',
  ],
  use: {
    headless: true,
    screenshot: "only-on-failure",
    video: "retain-on-failure"
  }
});