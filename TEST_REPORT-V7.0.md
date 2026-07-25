# Báo cáo kiểm thử LinhWinx 7.0

Ngày kiểm thử: 25/07/2026

## 1. Kiểm tra cú pháp

Đã chạy `node --check` cho toàn bộ file JavaScript của ứng dụng và các file kiểm thử.

Kết quả: **đạt**, không phát hiện lỗi cú pháp.

## 2. Kiểm tra bộ máy hỏi đáp nội bộ

Bộ kiểm thử nạp hồ sơ mẫu, dữ liệu thần số học, lịch vận trình, Tarot và bộ câu hỏi trong môi trường JavaScript độc lập.

- 19 nhóm câu hỏi.
- 133 câu hỏi gợi ý trong thư viện.
- 18 cách hỏi bổ sung bằng ngôn ngữ thông dụng.
- 1 câu hỏi ngoài phạm vi để kiểm tra ứng dụng không tự bịa câu trả lời.
- Tổng số trường hợp kiểm thử: **152**.
- Số trường hợp đạt: **152**.
- Số trường hợp lỗi: **0**.

Mỗi câu hỏi trong phạm vi phải đáp ứng:

- Có nội dung trả lời đủ dài và có cấu trúc.
- Được chuyển đến đúng nhóm chủ đề.
- Không hiện thông báo “nằm ngoài phạm vi”.
- Không chứa tham chiếu đến OpenAI, AI Gateway, GPT hoặc API key.

Câu hỏi ngoài phạm vi “Thủ đô nước Pháp là gì?” được từ chối đúng cách, không tạo câu trả lời không có trong dữ liệu.

## 3. Kiểm tra tài nguyên tĩnh

- Không thiếu file JavaScript, CSS, manifest hoặc biểu tượng được tham chiếu trong `index.html`.
- Không còn tham chiếu frontend đến `ai-config.js`, `oracle-ai.js` hoặc AI Gateway.
- `oracle-data.js` và `oracle.js` được nạp đúng.
- Service Worker dùng cache `linhwinx-v70-internal-qa-20260725`.
- Tarot có đủ **78 mã lá bài duy nhất**.
- Hai danh sách nơi sinh đều có **34 tỉnh, thành** và một tùy chọn nhập tọa độ khác.

Kết quả: **đạt**.

## 4. Kiểm tra tiếng Việt

Đã rà soát các file nội dung chính và loại bỏ những cách diễn đạt gây khó hiểu đã xác định, gồm:

- “mô thức” → “khuôn mẫu lặp lại”.
- “trường quan hệ” → “cách mối quan hệ đang vận hành”.
- “tích hợp” → “tổng hợp”.
- “đổi nhịp” → “thay đổi”.
- “lệch nhịp” → “thiếu cân bằng”.
- “cô tĩnh” → “tĩnh lặng”.

Số lần còn lại của các cụm trên trong file người dùng nhìn thấy: **0**.

## 5. Kiểm tra bản chạy trên máy

Đã khởi động `server.cjs` trên cổng thử nghiệm và kiểm tra:

- `/health` trả về trạng thái `ready: true`.
- Chế độ hoạt động là `internal-data-only`.
- Trang `index.html` được phục vụ thành công.
- Máy chủ không đọc API key và không có endpoint gọi dịch vụ trả lời bên ngoài.

Kết quả: **đạt**.

## 6. Giới hạn kiểm thử

Môi trường đóng gói không chạy ổn định Chromium headless để thực hiện toàn bộ thao tác giao diện bằng chuột. Vì vậy, các kiểm thử ở trên tập trung vào cú pháp, dữ liệu, bộ phân loại câu hỏi, nội dung trả lời, tài nguyên tĩnh và máy chủ local. Sau khi cập nhật GitHub Pages, nên kiểm tra nhanh trên Chrome hoặc Edge bằng một câu hỏi về hôn nhân, một câu hỏi về chuyển việc và một câu hỏi Tarot.
