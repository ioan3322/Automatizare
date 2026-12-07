import { defineConfig } from 'mobilewright';

export default defineConfig({
  testDir: "./tests",
  platform: "android",
  bundleId: "com.saucelabs.mydemoapp.android",
  reporter: [['html', { open: 'never' }]],
});
