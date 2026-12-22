import "dotenv/config";
import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    defaultCommandTimeout: 30000,
    pageLoadTimeout: 120000,
    responseTimeout: 60000,
    retries: {
      runMode: 2,
      openMode: 0,
    },
    supportFile: "cypress/support/e2e.js",
    chromeWebSecurity: false,
    env: {
      TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN || "",
      TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID || "-1002332982196",
      TELEGRAM_THREAD_ID: process.env.TELEGRAM_THREAD_ID || "",
    },
    setupNodeEvents(on, config) {
      on("task", {
        async sendTelegram(text) {
          const token = config.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN || "";
          const chatId = config.env.TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID || "-1002332982196";
          const threadId = config.env.TELEGRAM_THREAD_ID || process.env.TELEGRAM_THREAD_ID || "";

          if (!token) {
            console.warn("⚠️ [Telegram] TELEGRAM_BOT_TOKEN is not set — skipping notification");
            return { ok: false, reason: "missing_token" };
          }

          const body = { chat_id: chatId, text };
          if (threadId && String(threadId).trim() !== "" && String(threadId).trim() !== "1") {
            body.message_thread_id = Number(threadId);
          }

          try {
            const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(body),
            });
            const data = await res.text();
            if (res.ok) {
              console.log(`📩 [Telegram] Sent (${res.status}) to ${chatId}`);
              return { ok: true, status: res.status };
            }
            console.error(`❌ [Telegram] Failed (${res.status}): ${data.slice(0, 200)}`);
            return { ok: false, status: res.status, body: data.slice(0, 200) };
          } catch (err) {
            console.error(`❌ [Telegram] Network error: ${err?.message || err}`);
            return { ok: false, error: String(err?.message || err) };
          }
        },
      });
      return config;
    },
  },
});
