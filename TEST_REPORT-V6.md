# Báo cáo kiểm thử LinhWinx 6.0

Ngày kiểm thử: 25/07/2026

## Kết quả tổng quan

**Đạt kiểm thử kỹ thuật và kiểm thử tương tác chính.**

## 1. Cú pháp và tài nguyên

- Toàn bộ file JavaScript vượt qua `node --check`.
- `index.html` có 101 ID duy nhất, không có ID trùng.
- Tất cả tài nguyên nội bộ được tham chiếu trong HTML đều tồn tại.
- Service Worker có cache mới và chứa `destiny-engine.js`.
- Website trả thành công `index.html` và `destiny-engine.js` qua máy chủ HTTP local.

## 2. Hồ sơ cuộc đời 6.0

Kiểm thử độc lập `destiny-engine.js` xác nhận:

- Tạo 22 dòng năm: ba năm gần đây và 18 năm tương lai.
- Có đủ 10 lĩnh vực.
- Mỗi lĩnh vực trả về bốn năm nổi bật.
- Có đủ 12 tháng cho năm lựa chọn.
- Mỗi năm có điểm, nhãn, lý do, cảnh báo và mức độ sâu dữ liệu.
- Có hồ sơ môi trường nghề nghiệp và các cửa sổ nghề/khởi nghiệp/đi xa.

## 3. Kiểm thử tương tác trong Chromium

Do môi trường Chromium chặn truy cập trực tiếp `localhost`, ứng dụng được nạp vào trang kiểm thử nội bộ bằng Chrome DevTools Protocol. Kết quả sau khi điền hồ sơ mẫu và gửi biểu mẫu:

- 14 phần báo cáo được dựng thành công.
- 6 thẻ tổng quan cửa sổ quyết định.
- 10 tab lĩnh vực.
- 4 thẻ năm nổi bật cho tab đang chọn.
- 21 dòng năm trong bảng chi tiết.
- 60 ô điểm trong ma trận 12 tháng × 5 lĩnh vực.
- Đổi sang tab Khởi nghiệp thành công.
- Bấm một năm mở bảng giải thích chi tiết thành công.
- Dấu ấn “Một sản phẩm của NinhPham” hiển thị.
- Không có lỗi JavaScript khi tạo báo cáo hoặc dùng tab/bảng chi tiết.

Một lỗi mạng duy nhất trong trang kiểm thử là Google Fonts không phân giải được do môi trường không có Internet; ứng dụng vẫn dùng font hệ thống dự phòng và chức năng không bị ảnh hưởng.

## 4. Các module hiện có

- Tarot: đủ 78 lá và 78 ID duy nhất.
- Nơi sinh: đủ 34 lựa chọn tỉnh/thành trong cả Hồ sơ cuộc đời và Bản đồ sao.
- Nhân tướng AI: file engine và dữ liệu đặc điểm có mặt, cú pháp hợp lệ.
- Đăng nhập: `auth.js` có mặt, cú pháp hợp lệ và màn hình khóa được giữ nguyên.
- PWA: manifest hợp lệ, Service Worker cập nhật phiên bản 6.0.

## 5. Giới hạn kiểm thử

- Không thực hiện xác minh khoa học cho kết quả bói toán vì đây là hệ thống diễn giải biểu tượng.
- MediaPipe cần được thử thêm bằng ảnh thật trên Chrome/Edge của người dùng vì mô hình AI có thể phụ thuộc mạng trong lần tải đầu.
- Astronomy Engine trên GitHub Pages phụ thuộc CDN; khi không tải được, ứng dụng tự ghi rõ chế độ dự phòng.
