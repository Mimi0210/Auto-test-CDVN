# auto-test-personal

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

- `TELEGRAM_CHAT_ID`: `-1002332982196` (mặc định đã cấu hình sẵn)
- `TELEGRAM_THREAD_ID`: để trống cho topic General

### 1. Thiết lập trên GitHub Actions (chạy tự động mỗi 30 phút)
1. Vào **Settings → Secrets and variables → Actions → New repository secret**
2. Thêm secret:
   - Name: `TELEGRAM_BOT_TOKEN`
   - Value: token bot từ `@BotFather` (đảm bảo bot đã được thêm vào nhóm **CDVN-oceanpark**)
3. Có thể chạy thử ngay tại tab **Actions → Check Servers Are Live → Run workflow**.

### 2. Chạy ở máy local
```bash
cp .env.example .env
# Điền TELEGRAM_BOT_TOKEN vào .env
npm install
npm run cy:run-check-live
```
