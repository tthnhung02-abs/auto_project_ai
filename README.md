# Tính ngày nghỉ phép

Ứng dụng web cơ bản (HTML/CSS/JavaScript thuần, không cần build) để tính số ngày phép cần dùng cho một khoảng thời gian nghỉ.

## Tính năng
- Tính số ngày làm việc giữa hai ngày (tính cả hai đầu), tự trừ Chủ nhật và thứ Bảy (có tuỳ chọn thứ Bảy là ngày làm việc).
- Tự trừ ngày lễ dương lịch cố định: 1/1, 30/4, 1/5, 2/9. Ngày lễ khác (Tết Âm lịch, Giỗ Tổ, nghỉ bù) nhập thêm trong ô "Ngày lễ bổ sung".
- Nghỉ nửa ngày ở ngày đầu và/hoặc ngày cuối.
- Quỹ phép năm = phép cơ bản + 1 ngày cho mỗi 5 năm làm việc; hiển thị số ngày còn lại và cảnh báo khi vượt quá.

## Chạy ứng dụng
Mở trực tiếp file `index.html` bằng trình duyệt, hoặc:

```bash
npm start   # mở http://localhost:8080
```

## Kiểm thử
```bash
npm install
npx playwright install chromium   # lần đầu
npm test            # unit test cho logic trong src/leave.js (node:test)
npm run test:e2e    # test end-to-end bằng Playwright (tự bật server local)
npm run test:all    # chạy cả hai
```

Chạy test e2e vào trang đã deploy trên GitHub Pages:
```bash
BASE_URL=https://tthnhung02-abs.github.io/auto_project_ai/ npm run test:e2e
```

Test e2e nằm trong `e2e/`: `leave-page.js` là Page Object, `leave.spec.js` gồm 26 kịch bản (giao diện ban đầu, tính ngày phép, cuối tuần, ngày lễ, nửa ngày, thâm niên, vượt phép, lỗi nhập liệu, nút Nhập lại). GitHub Actions (`.github/workflows/tests.yml`) chạy toàn bộ test cho mỗi pull request và mỗi lần push lên `main`, và lưu báo cáo HTML thành artifact `playwright-report`.

Mọi phần tử giao diện đều có thuộc tính `data-testid` (ví dụ `start-date`, `end-date`, `calc-btn`, `out-leave`, `out-remaining`, `status`, `error`) để viết test tự động bằng Playwright/Selenium. Ô `status` có thêm `data-state="ok"` hoặc `"over"`.

## Cấu trúc
```
index.html          Giao diện
src/leave.js        Logic tính toán (dùng được cả trên trình duyệt và Node)
src/app.js          Gắn logic vào giao diện
src/style.css       Giao diện
tests/              Unit test
e2e/                Test end-to-end (Playwright)
```

## Quy trình QC với AI (VS Code)
Dự án được test: AI Gateway (nhận request và forward sang LiteLLM). Bộ rule cho AI (GitHub Copilot, Claude Code…) theo 5 bước: test plan → test design → test cases → execute → bug report.

```
.github/copilot-instructions.md      Rule chung (output format, constraints)
.github/instructions/0X-*.md         Rule từng bước (tự áp dụng theo thư mục qc/0X-*)
.github/prompts/qc-*.prompt.md       Lệnh chat: /qc-test-plan, /qc-test-design, /qc-test-cases, /qc-execute, /qc-bug-report
AGENTS.md, CLAUDE.md                 Trỏ các AI agent khác tới cùng bộ rule
qc/business-rules/                   Business rules (nguồn duy nhất cho kết quả mong đợi)
qc/templates/                        Template từng bước
qc/01-test-plan/ … qc/05-defects/    Nơi lưu output từng bước
```

Cách dùng: mở repo trong VS Code, mở Copilot Chat (chế độ Agent), gõ `/qc-test-plan` và nhập tên feature, rồi lần lượt các bước tiếp theo.
