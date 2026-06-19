// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  reporter: [
    ['list'],
    ['./result-file-reporter.js', { outputDir: 'test-results' }]
  ],
  use: {
    trace: 'on-first-retry'
  }
});
