# LinhWinx — bản GitHub Pages không cần thư mục .github

Đây là ứng dụng web tĩnh, không cần backend, không cần cài Node.js và không cần GitHub Actions.
Toàn bộ dữ liệu được xử lý trực tiếp trong trình duyệt.

## Cách tải lên GitHub

1. Tạo một repository mới, ví dụ: `linhwinx`.
2. Trong repository, chọn **Add file → Upload files**.
3. Giải nén gói ZIP này trên máy.
4. Mở thư mục vừa giải nén, chọn toàn bộ các file và thư mục nhìn thấy, rồi kéo vào trang Upload files của GitHub.
5. Bấm **Commit changes**.

Các file `index.html`, `app.js`, `styles.css` phải nằm ngay ngoài cùng của repository, không được nằm trong một thư mục con khác.

## Bật GitHub Pages

1. Mở repository trên GitHub.
2. Chọn **Settings → Pages**.
3. Trong phần **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/(root)**
4. Bấm **Save**.
5. Sau khi GitHub hoàn thành triển khai, địa chỉ thường có dạng:
   `https://TEN-TAI-KHOAN.github.io/linhwinx/`

## Chạy thử trên máy

Không nên mở trực tiếp `index.html` bằng `file://`, vì Service Worker cần HTTP.

Với Python:

```bash
python -m http.server 8080
```

Sau đó mở: `http://localhost:8080`

## Các phân hệ

- Xem theo ngày sinh: cung hoàng đạo, Can Chi, con giáp và ngũ hành.
- Thần số học Pythagoras.
- Tarot 1 lá hoặc 3 lá.
- Nhân tướng học bằng cách tự chọn đặc điểm.
- Bản đồ sao với chế độ trực tuyến và ngoại tuyến rút gọn.

## Lưu ý

- Dữ liệu hồ sơ chỉ lưu trên thiết bị bằng `localStorage`.
- Ảnh khuôn mặt không được tải lên máy chủ và không được phân tích tự động.
- Nội dung chỉ phục vụ giải trí và tự chiêm nghiệm.
