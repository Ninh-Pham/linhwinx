# LinhWinx 7.0 — Bản hỏi đáp nội bộ dành cho người Việt

LinhWinx là ứng dụng xem và tự suy ngẫm dựa trên họ tên, ngày giờ nơi sinh, thần số học, Tarot, bản đồ sao và nhân tướng học. Bản 7.0 tập trung vào hai việc:

1. Loại bỏ hoàn toàn chức năng dùng AI bên ngoài để trả lời câu hỏi tự do.
2. Chuẩn hóa tiếng Việt và chỉ trả lời bằng dữ liệu, công thức và quy tắc đang có trong chương trình.

Ứng dụng chạy trên GitHub Pages hoặc trực tiếp trên máy. Hồ sơ, lịch sử hỏi đáp và kết quả được lưu trên thiết bị đang sử dụng.

## Đăng nhập

- Tài khoản: `Linhwinx`
- Mật khẩu: `LinhyeuNinh`

GitHub Pages là website tĩnh. Màn hình đăng nhập chỉ là lớp khóa giao diện ở phía trình duyệt, không tương đương hệ thống xác thực bằng máy chủ.

## Hỏi LinhWinx

Mục **Hỏi LinhWinx** dùng một bộ máy tra cứu nội bộ. Câu hỏi được phân loại, sau đó đối chiếu với:

- Hồ sơ họ tên và ngày sinh.
- Số Đường đời, Biểu đạt, Linh hồn, Nhân cách và các chỉ số liên quan.
- Năm cá nhân, Tháng cá nhân, Đỉnh cao, Thử thách và Chu kỳ Giai đoạn.
- Lịch vận trình theo năm và tháng cho tình yêu, hôn nhân, sự nghiệp, chuyển việc, khởi nghiệp, tài chính, đi xa, học tập, gia đình và nhịp sống.
- Dữ liệu 78 lá Tarot và các kiểu trải bài.
- Thuật ngữ bản đồ sao, quy tắc giờ sinh và nơi sinh.
- Quy trình quét đặc điểm hình học khuôn mặt và kho diễn giải nhân tướng học.
- Hướng dẫn sử dụng ứng dụng.

Kho câu hỏi gợi ý có **133 câu**, chia thành 19 nhóm. Bộ phân loại còn nhận nhiều cách nói thông dụng của người Việt như “bao giờ lấy chồng”, “có nên nghỉ việc”, “năm nào mở cửa hàng”, “có hợp đi làm xa nhà” hoặc “tháng nào nên giảm tải công việc”.

Nếu câu hỏi thực sự nằm ngoài phạm vi của ứng dụng, LinhWinx nói rõ giới hạn thay vì tự tạo thông tin không có căn cứ.

## Cấu trúc câu trả lời

Tùy nội dung, câu trả lời có thể gồm:

- Kết luận ngắn, viết bằng tiếng Việt trực tiếp.
- Các năm hoặc tháng thuận lợi hơn.
- Các giai đoạn nên chuẩn bị kỹ hơn.
- Lý do dựa trên dữ liệu nào trong hồ sơ.
- Việc nên chuẩn bị.
- Điều không nên làm.
- Giới hạn của kết quả và dữ kiện thực tế cần kiểm tra.

Điểm số trong ứng dụng là điểm so sánh nội bộ giữa các giai đoạn, không phải xác suất một sự kiện chắc chắn xảy ra.

## Các phần chính

- Hồ sơ cuộc đời và lịch vận trình nhiều năm.
- Thần số học chuyên sâu.
- Tarot đủ 78 lá, nhiều kiểu trải bài và nhật ký.
- Nhân tướng học: tải ảnh, đo điểm mốc, người dùng xác nhận rồi mới luận giải.
- Bản đồ sao, hành tinh, nhà và góc hợp.
- Danh sách 34 tỉnh, thành Việt Nam và tùy chọn nhập tọa độ.
- Lưu dữ liệu cục bộ, in kết quả và cài dưới dạng PWA.
- Dấu ấn “Một sản phẩm của NinhPham”.

## Quyền riêng tư

- Không có chức năng gửi câu hỏi hoặc hồ sơ đến dịch vụ AI bên ngoài.
- Ảnh khuôn mặt được xử lý trên thiết bị. Mã ứng dụng không chủ động tải ảnh lên máy chủ.
- Dữ liệu Local Storage không tự đồng bộ giữa các trình duyệt hoặc thiết bị.

## Giới hạn sử dụng

Các nội dung huyền học là diễn giải biểu tượng và tham khảo. Không dùng LinhWinx để:

- Chẩn đoán bệnh hoặc trì hoãn điều trị.
- Khẳng định tai nạn, cái chết, phản bội hoặc ly hôn chắc chắn.
- Dự đoán khả năng mang thai, số con hoặc giới tính con.
- Bảo đảm lợi nhuận đầu tư, kết quả pháp lý hoặc thành công kinh doanh.

## Cập nhật GitHub Pages

1. Giải nén gói GitHub Pages hoặc gói Core Update.
2. Tải các file bên trong lên thư mục gốc của repository.
3. Giữ nguyên workflow GitHub Pages đang có trong repository.
4. Commit vào nhánh `main`.
5. Chờ Actions hoàn tất.
6. Mở lại trang và bấm `Ctrl + Shift + R`.

Các file hỏi đáp bắt buộc:

```text
oracle-data.js
oracle.js
```

Hai file cũ `ai-config.js` và `oracle-ai.js` không còn được sử dụng và có thể xóa khỏi repository.
