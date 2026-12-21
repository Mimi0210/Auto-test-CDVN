import "dotenv/config";
import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    defaultCommandTimeout: 30000,
    pageLoadTimeout: 60000,
    responseTimeout: 60000,
    supportFile: "cypress/support/e2e.js",
    chromeWebSecurity: false,
    env: {
      TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN || "",
      TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID || "-1002332982196",
      TELEGRAM_THREAD_ID: process.env.TELEGRAM_THREAD_ID || "",
    },
    setupNodeEvents(on, config) {
      return config;
    },
  },
});
