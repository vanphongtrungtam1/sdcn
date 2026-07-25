# Sơ đồ chỗ ngồi lớp học

Bộ file có thể upload trực tiếp lên GitHub Pages.

## Bố cục

- Góc nhìn từ phía sau lớp nhìn về phía màn hình.
- Dãy 7 hiển thị trên cùng.
- Dãy 1 hiển thị dưới cùng.
- Màn hình nằm ngay bên dưới dãy 1.
- Hai khu vực trái và phải, mỗi bên có 7 dãy bàn và mỗi dãy có 4 chỗ.

## Chức năng

- Ảnh học viên được ưu tiên hiển thị lớn.
- Khi chưa có ảnh, bấm dấu **+** trong ô ảnh để upload.
- Khi đã có ảnh, bấm dấu **+** màu xanh để thay ảnh.
- Bấm dấu **×** màu đỏ để xóa ảnh tải sai.
- STT và họ tên nằm trong cùng một thẻ bên dưới ảnh.
- Kéo thẻ STT và họ tên để di chuyển hoặc đổi chỗ học viên.
- Chỉnh sửa STT, họ tên, ghi chú và ảnh.
- Tự động lưu dữ liệu trên trình duyệt.
- Xuất và nhập file JSON để sao lưu dữ liệu cùng ảnh.
- In sơ đồ chỗ ngồi.


## Chế độ Zoom

- **Zoom lớn:** phóng lớn ảnh và thẻ học viên để quan sát chi tiết.
- **Bình thường:** tự căn theo chiều cao màn hình để ưu tiên hiển thị trọn khoảng 5 dãy bàn.
- **Thu nhỏ:** tự thu nhỏ để toàn bộ 7 dãy và phần **MÀN HÌNH** nằm trong một màn hình.
- Chế độ được chọn sẽ được ghi nhớ trên trình duyệt.
- Khi thay đổi kích thước cửa sổ, sơ đồ tự tính lại tỷ lệ hiển thị.

## Đưa lên GitHub Pages

1. Tạo repository mới trên GitHub.
2. Upload các file `index.html`, `style.css`, `script.js`.
3. Vào **Settings → Pages**.
4. Chọn **Deploy from a branch**.
5. Chọn branch `main` và thư mục `/root`.
6. Bấm **Save**.

## Lưu ý

GitHub Pages không có cơ sở dữ liệu riêng. Ảnh được lưu trong trình duyệt của từng thiết bị. Dùng **Xuất dữ liệu** và **Nhập dữ liệu** để chuyển dữ liệu, vị trí và ảnh sang máy khác.
