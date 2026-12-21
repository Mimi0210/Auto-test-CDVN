# auto-test-CDVN

Repo Cypress kiểm tra tự động tình trạng hoạt động (healthcheck) của các dự án **Studybooks** và **Houselink**, gửi cảnh báo về Telegram nhóm **CDVN-oceanpark** (topic General).

## Các dự án đang được check

- **Studybooks** (`cypress/e2e/001-check-server-is-live/01-studybooks-live.cy.js`):
  - `https://studybooks.vn`
  - `https://video.studybooks.vn`
  - `https://getapp.studybooks.vn`
- **Houselink** (`cypress/e2e/001-check-server-is-live/02-houselink-live.cy.js`):
  - `https://houselink.com.vn`
  - `https://app.houselink.com.vn`

## Cấu hình Telegram (CDVN-oceanpark - Topic General)

- `TELEGRAM_CHAT_ID`: `-1002332982196` (mặc định đã cấu hình sẵn trong `.gitlab-ci.yml`)
- `TELEGRAM_THREAD_ID`: để trống cho topic General

### 1. Thiết lập trên GitLab CI/CD
1. Vào **Settings → CI/CD → Variables → Add variable**
2. Thêm biến:
   - Key: `TELEGRAM_BOT_TOKEN`
   - Value: token bot từ `@BotFather` (bot phải đã được thêm vào nhóm **CDVN-oceanpark**)
   - Bật **Mask variable** (và **Protect** nếu muốn)
3. Tạo lịch chạy định kỳ: **Build → Pipeline schedules → New schedule**, interval `*/30 * * * *`, target branch `main`.
4. Chạy thử ngay: **Build → Pipelines → Run pipeline**.

### 2. Chạy ở máy local
```bash
cp .env.example .env
# Điền TELEGRAM_BOT_TOKEN vào .env
npm install
npm run cy:run-check-live
```
