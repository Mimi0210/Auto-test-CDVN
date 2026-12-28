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

- `TELEGRAM_CHAT_ID`: `-1002332982196` (mặc định đã cấu hình sẵn trong `.github/workflows/healthcheck.yml`)
- `TELEGRAM_THREAD_ID`: để trống cho topic General

### 1. Thiết lập trên GitHub Actions
1. Tạo repo trên GitHub (khuyến nghị để **Public** để được **miễn phí không giới hạn phút chạy**; repo Private có giới hạn 2.000 phút/tháng).
2. Vào **Settings → Secrets and variables → Actions → Repository secrets → New repository secret**:
   - Name: `TELEGRAM_BOT_TOKEN`
   - Secret: token bot từ `@BotFather` (bot phải đã được thêm vào nhóm **CDVN-oceanpark**)
3. *(Tùy chọn)* Nếu muốn đổi nhóm/topic Telegram, vào tab **Variables** thêm `TELEGRAM_CHAT_ID` và `TELEGRAM_THREAD_ID`.
4. Lịch chạy định kỳ đã cấu hình sẵn trong `.github/workflows/healthcheck.yml` (`*/30 * * * *` — mỗi 30 phút).
5. Chạy thử ngay: vào tab **Actions → Healthcheck → Run workflow**.

### 2. Chạy ở máy local
```bash
cp .env.example .env
# Điền TELEGRAM_BOT_TOKEN vào .env
npm install
npm run cy:run-check-live
```
