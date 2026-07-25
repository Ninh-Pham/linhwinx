# Báo cáo kiểm thử LinhWinx 3.0

Ngày kiểm tra: 25/07/2026

## Kiểm tra kỹ thuật đã hoàn tất

- `data.js`, `insights.js`, `app.js` và `sw.js` vượt qua `node --check`.
- Máy chủ local trả HTTP 200 cho `index.html`, `app.js`, `data.js`, `insights.js`, CSS, manifest và icon.
- Smoke test bằng Node với DOM giả lập đã chạy thành công luồng Hồ sơ cuộc đời.
- Hồ sơ thử nghiệm tạo được:
  - Đường đời và các chỉ số tên.
  - 3 Chu kỳ Giai đoạn.
  - 4 Đỉnh cao và 4 Thử thách.
  - Hơn 20 mốc cuộc đời đã chọn lọc.
  - 12 tháng dự báo cho năm lựa chọn.
  - Bảng xếp hạng nghề nghiệp.
  - Kết quả HTML hơn 35.000 ký tự, có đủ phần tổng quan, nghề nghiệp, tình yêu, hôn nhân và gia đình.
- Mọi ID mới trong form ngày sinh đều tồn tại trong `index.html`.
- `insights.js` được tải trước `app.js`.
- Service worker đã thêm `insights.js` vào bộ tài nguyên lõi và đổi cache sang phiên bản 3.

## Kiểm tra nghiệp vụ

- Khi đánh dấu không biết giờ sinh, app không dùng Cung Mọc và 12 nhà.
- Phần con cái chỉ phân tích phong cách nuôi dưỡng, không dự báo số con, giới tính hoặc khả năng sinh sản.
- Nhãn thận trọng không được diễn đạt như tai nạn hoặc bệnh tật chắc chắn.
- Phần nghề nghiệp ghi rõ điểm số là điểm phù hợp biểu tượng, không phải kiểm tra năng lực.
- Phần tài chính ghi rõ không dùng kết quả làm khuyến nghị đầu tư.

## Giới hạn môi trường kiểm thử

Chromium headless trong môi trường đóng gói bị treo do thiếu dịch vụ DBus, nên không thể hoàn tất ảnh chụp giao diện tự động. Thay vào đó đã thực hiện kiểm tra cú pháp, khởi tạo, luồng tính toán, render HTML và tài nguyên HTTP.

Sau khi cập nhật GitHub Pages, nên thử nhanh trên Chrome máy tính và điện thoại, đặc biệt với hồ sơ có và không có giờ sinh.
