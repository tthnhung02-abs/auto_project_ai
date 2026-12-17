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
npm test    # unit test cho logic trong src/leave.js (node:test)
```

Mọi phần tử giao diện đều có thuộc tính `data-testid` (ví dụ `start-date`, `end-date`, `calc-btn`, `out-leave`, `out-remaining`, `status`, `error`) để viết test tự động bằng Playwright/Selenium. Ô `status` có thêm `data-state="ok"` hoặc `"over"`.

## Cấu trúc
```
index.html          Giao diện
src/leave.js        Logic tính toán (dùng được cả trên trình duyệt và Node)
src/app.js          Gắn logic vào giao diện
src/style.css       Giao diện
tests/              Unit test
```
