# Thay đổi LinhWinx 7.0

## Hỏi đáp

- Loại bỏ hoàn toàn phần trả lời bằng OpenAI, AI Gateway và API key.
- Thay bằng bộ máy hỏi đáp nội bộ chạy trên thiết bị.
- Thêm `oracle-data.js` và viết lại `oracle.js`.
- Bổ sung 19 nhóm câu hỏi và 133 câu gợi ý.
- Nhận diện cách hỏi thông dụng của người Việt, kể cả câu không dấu.
- Câu trả lời cá nhân hóa bằng hồ sơ, lịch năm, lịch tháng, thần số học và dữ liệu chuyên đề.
- Câu hỏi ngoài phạm vi được thông báo rõ, không tự bịa câu trả lời.
- Lịch sử hỏi đáp được lưu trên thiết bị.

## Chuẩn hóa tiếng Việt

- Sửa các cách diễn đạt mơ hồ như “mô thức”, “trường quan hệ”, “tích hợp”, “đổi nhịp” và “cô tĩnh”.
- Thay bằng các cụm dễ hiểu như “khuôn mẫu lặp lại”, “cách mối quan hệ đang vận hành”, “tổng hợp”, “thay đổi” và “tĩnh lặng”.
- Chuẩn hóa tên mục, tiêu đề và lời khuyên sang tiếng Việt trực tiếp.
- Giảm các câu khẳng định mơ hồ; thêm căn cứ đã dùng và việc thực tế cần kiểm tra.

## Kỹ thuật

- Cập nhật cache PWA sang `linhwinx-v70-internal-qa-20260725`.
- Xóa tham chiếu đến `ai-config.js`, `oracle-ai.js` và thư mục AI Gateway.
- Bản chạy máy không còn đọc `OPENAI_API_KEY` hoặc file khóa.
- Máy chủ local chỉ phục vụ file tĩnh và kiểm tra trạng thái.
