# LinhWinx — báo cáo kiểm tra

Ngày kiểm tra: 25/07/2026

## Kiểm tra tĩnh

- JavaScript vượt qua `node --check`.
- HTML có đầy đủ các section và id cần cho 5 module.
- Local HTTP server trả về `200 OK` cho trang chính.

## Smoke test bằng Chromium/Playwright

Đã chạy các thao tác tự động sau:

1. Chuyển từ trang chủ sang module Ngày sinh.
2. Nhập `Nguyễn Minh Anh`, ngày `15/08/1998`; kết quả trả về cung Sư Tử.
3. Tạo thần số học; hiển thị đủ 6 thẻ chỉ số.
4. Rút trải bài Tarot 3 lá; hiển thị đủ 3 lá không trùng.
5. Tạo bản tự quan sát nhân tướng học; hiển thị đủ 6 nhóm đặc điểm.
6. Tạo bản đồ sao ở chế độ ngoại tuyến; hiển thị đủ 10 thiên thể và vòng hoàng đạo.
7. Không ghi nhận JavaScript page error trong chuỗi thao tác trên.
8. Kiểm tra responsive ở viewport 390 × 844; menu mobile và bố cục một cột hoạt động.

## Giới hạn kiểm tra

Môi trường kiểm tra không truy cập CDN công cộng, nên nhánh Astronomy Engine trực tuyến chưa được chạy tại đây. Nhánh ngoại tuyến và cơ chế tự chuyển chế độ đã được kiểm tra. Khi chạy trên máy có Internet, app tải Astronomy Engine 2.1.19 từ jsDelivr.
