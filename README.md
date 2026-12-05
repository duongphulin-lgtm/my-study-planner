# My Study Planner – PWA

Ứng dụng tự học chạy trên trình duyệt và có thể cài lên Android như ứng dụng PWA.

## Các tệp
- `index.html`: giao diện và cấu hình PWA.
- `app.js`: lịch học, đánh dấu hoàn thành, thống kê 7 ngày, từ vựng và nhắc giờ khi ứng dụng đang mở.
- `manifest.webmanifest`: tên, biểu tượng, màu sắc và chế độ hiển thị khi cài.
- `sw.js`: service worker hỗ trợ mở offline sau lần tải đầu tiên.
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`: các biểu tượng ứng dụng. Các tệp được đặt cùng thư mục gốc để tải lên GitHub từ điện thoại dễ hơn.

## Đưa lên GitHub Pages (không cần lập trình)
1. Tạo repository mới tên `my-study-planner`. Chọn Public nếu đang dùng GitHub Free.
2. Giải nén file ZIP này trên máy tính hoặc điện thoại.
3. Trong repository, chọn Add file → Upload files.
4. Tải lên tất cả các tệp trong thư mục `my-study-planner` (các tệp đều nằm cùng cấp). Trên điện thoại, bạn có thể chọn nhiều tệp cùng lúc nếu trình quản lý tệp hỗ trợ.
5. Chọn Commit changes.
6. Mở Settings → Pages.
7. Ở Build and deployment, chọn Source: Deploy from a branch.
8. Chọn Branch: `main`, Folder: `/(root)`, rồi Save.
9. Đợi GitHub xuất bản website; địa chỉ thường có dạng `https://TEN-GITHUB.github.io/my-study-planner/`.

## Cài trên Android
1. Mở địa chỉ GitHub Pages bằng Chrome.
2. Chờ trang tải xong; mở menu ⋮.
3. Chọn `Cài đặt ứng dụng` hoặc `Thêm vào màn hình chính` → `Cài đặt`.
4. Biểu tượng My Study Planner sẽ xuất hiện trên màn hình.

## Lưu ý
- PWA cần HTTPS; GitHub Pages hỗ trợ HTTPS.
- Service worker giúp mở ứng dụng offline sau khi đã tải trang và các tệp cần thiết ít nhất một lần.
- LocalStorage chỉ lưu dữ liệu trên trình duyệt/thiết bị hiện tại; không tự đồng bộ sang máy khác.
- Nhấn nút “Bật nhắc” để cấp quyền thông báo. Nhắc giờ hoạt động khi ứng dụng/trang đang mở. Thông báo khi ứng dụng đã đóng cần push notification và máy chủ/backend.
- Dữ liệu của bản nhúng trong ChatGPT không tự chuyển sang website GitHub Pages; hai nơi lưu trữ riêng.
