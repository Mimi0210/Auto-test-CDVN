import './commands';

// Hide fetch/XHR requests in Cypress Command Log
const app = window.top;
if (app && !app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style');
  style.innerHTML = '.command-name-request, .command-name-xhr { display: none }';
  style.setAttribute('data-hide-command-log-request', '');
  app.document.head.appendChild(style);
}

/**
 * Shorten Cypress error text for Telegram (drops callback source, doc URLs, long stacks).
 */
function summarizeErrorForTelegram(raw) {
  if (!raw) return '(no message)';
  let s = String(raw).trim();

  const statusMatch = s.match(/>\s*(\d{3}:\s*[A-Za-z ]+)/);
  if (statusMatch) {
    return statusMatch[1];
  }

  const cutAfter = [
    '\n\nThe callback function was:',
    '\nThe callback function was:',
    '\n\nhttps://on.cypress.io/',
    '\nhttps://on.cypress.io/',
  ];
  for (const marker of cutAfter) {
    const i = s.indexOf(marker);
    if (i !== -1) s = s.slice(0, i).trim();
  }

  const yc = '\n\nYour callback function returned';
  const j = s.indexOf(yc);
  if (j !== -1) {
    const before = s.slice(0, j).trim();
    if (before.length > 0) s = before;
  }

  const maxLen = 420;
  if (s.length > maxLen) {
    s = `${s.slice(0, maxLen).trim()}…`;
  }

  return s;
}

let telegramSent = false;

function postTelegram(text) {
  const token = Cypress.env('TELEGRAM_BOT_TOKEN');
  const chatId = Cypress.env('TELEGRAM_CHAT_ID') || '-1002332982196';
  const threadId = Cypress.env('TELEGRAM_THREAD_ID');

  if (!token) {
    cy.log('⚠️ TELEGRAM_BOT_TOKEN is not set — skipping Telegram notification');
    return;
  }

  const body = {
    chat_id: chatId,
    text,
  };

  // Topic General (id = 1) không cần truyền message_thread_id trong Telegram Bot API
  if (threadId && String(threadId).trim() !== '' && String(threadId).trim() !== '1') {
    body.message_thread_id = Number(threadId);
  }

  return cy
    .request({
      method: 'POST',
      url: `https://api.telegram.org/bot${token}/sendMessage`,
      body,
      failOnStatusCode: false,
    })
    .then((res) => {
      const ok = res.status >= 200 && res.status < 300;
      telegramSent = ok;
      const preview = typeof res.body === 'string' ? res.body : JSON.stringify(res.body ?? '');
      cy.log(`${ok ? '📩 Telegram sent' : '❌ Telegram failed'} (${res.status}): ${String(preview).slice(0, 160)}`);
    });
}

Cypress.Commands.add('pushTelegramError', (message) => {
  const text = String(message || '').trim();
  if (!text) return;
  return postTelegram(text);
});

beforeEach(() => {
  telegramSent = false;
});

afterEach(function () {
  if (this.currentTest.state === 'failed') {
    const errorMessage = this.currentTest.err?.message || '';

    const isReactError =
      errorMessage.includes('Minified React error') ||
      errorMessage.includes('reactjs.org/docs/error-decoder') ||
      errorMessage.includes('Invariant Violation');

    if (isReactError) {
      console.warn('⚠️ React error detected – skip Telegram notify');
      return;
    }

    if (telegramSent) return;

    const testTitle = this.currentTest.title;
    const message = `❌ Test "${testTitle}" has failed!\n🧪 Error: ${summarizeErrorForTelegram(errorMessage)}`;
    postTelegram(message);
  }
});

Cypress.on('uncaught:exception', (err) => {
  const msg = err.message || '';

  if (
    msg.includes('Minified React error') ||
    msg.includes('reactjs.org/docs/error-decoder') ||
    msg.includes('Invariant')
  ) {
    console.warn('⚠️ React error ignored');
    return false;
  }

  return true;
});
