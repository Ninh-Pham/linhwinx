# LinhWinx 6.0 — Bản hoàn thiện tổng hợp

LinhWinx 6.0 là ứng dụng huyền học chạy tĩnh trên GitHub Pages hoặc trực tiếp trên máy. Toàn bộ phép tính chính và dữ liệu người dùng được xử lý trong trình duyệt.

## Đăng nhập

- Tài khoản: `Linhwinx`
- Mật khẩu: `LinhyeuNinh`

Lưu ý: GitHub Pages là website tĩnh. Màn hình đăng nhập là lớp khóa giao diện ở phía trình duyệt, không tương đương hệ thống xác thực có máy chủ và cơ sở dữ liệu.

## Nâng cấp quan trọng của 6.0

### Hồ sơ cuộc đời và lịch quyết định 18 năm

Ứng dụng kết hợp:

- Họ tên khai sinh và các chỉ số tên.
- Ngày sinh và chu kỳ Năm/Tháng cá nhân.
- Ba Chu kỳ Giai đoạn.
- Bốn Đỉnh cao và các Thử thách.
- Cung Mặt Trời, vị trí hành tinh và các góc hợp.
- Cung Mọc, Nhà 2/4/5/7/10 khi có giờ sinh chính xác.

Từ đó, ứng dụng chấm điểm từng năm cho 10 lĩnh vực:

1. Tình yêu.
2. Hôn nhân và cam kết.
3. Sự nghiệp.
4. Khởi nghiệp.
5. Chuyển việc.
6. Tài chính.
7. Chuyển nơi ở hoặc đi xa.
8. Học tập.
9. Gia đình.
10. Nhịp sống và cân bằng.

Mỗi năm có điểm 20–94, lý do, lớp dữ liệu đang tác động, mức độ sâu dữ liệu và hành động nên cân nhắc. Đây là cửa sổ biểu tượng để chuẩn bị, không phải cam kết sự kiện chắc chắn.

### Ma trận 12 tháng

Năm được chọn có ma trận riêng cho tình cảm, công việc, khởi nghiệp, tiền bạc và gia đình. Mỗi ô kết hợp Tháng cá nhân với góc hợp hành tinh trong mô hình.

### Môi trường nghề nghiệp

Báo cáo gợi ý:

- Nhịp làm việc phù hợp.
- Môi trường nên ưu tiên.
- Tổ chức lớn, đội nhỏ hay mô hình lai.
- Nên giữ nền tảng hiện tại hay thử môi trường rộng hơn.
- Ba năm thuận để phát triển nghề, thử khởi nghiệp và cân nhắc đi xa.

## Các module được giữ và kiểm tra lại

- Thần số học chuyên sâu.
- Tarot 78 lá với phân tích câu hỏi, chín kiểu trải bài và nhật ký.
- Nhân tướng AI: tải ảnh, đo đường nét, người dùng xác nhận rồi mới luận giải.
- Bản đồ sao Equal House, hành tinh, nhà, góc hợp và transit 12 tháng.
- Danh sách 34 tỉnh, thành Việt Nam và nhập tọa độ thủ công.
- PWA, bộ nhớ cục bộ, in báo cáo và phiên bản chạy máy.
- Dấu ấn “Một sản phẩm của NinhPham”.

## Cập nhật GitHub Pages

1. Giải nén bộ mã.
2. Tải toàn bộ nội dung bên trong lên thư mục gốc repository.
3. Giữ workflow GitHub Pages đang có trong repository.
4. Commit vào nhánh `main`.
5. Chờ Actions có dấu tích xanh.
6. Mở trang và bấm `Ctrl + Shift + R`.

File mới bắt buộc:

```text
destiny-engine.js
```

File này phải cùng cấp với `index.html`, `app.js`, `data.js` và `styles.css`.

## Quyền riêng tư và giới hạn

- Hồ sơ và lịch sử được lưu bằng Local Storage trên thiết bị.
- Ảnh khuôn mặt được xử lý trên thiết bị; mã ứng dụng không tải ảnh lên máy chủ riêng.
- Các kết quả là diễn giải biểu tượng và tự suy ngẫm.
- Không dùng ứng dụng để chẩn đoán sức khỏe, bảo đảm đầu tư, xác định thời điểm mang thai, số con, tai nạn hoặc quyết định pháp lý.
