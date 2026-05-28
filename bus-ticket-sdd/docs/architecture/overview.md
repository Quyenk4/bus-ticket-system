# 📋 Tổng quan Hệ thống (System Overview)

Hệ thống **Hệ thống quản lý bán vé xe khách đa kênh (Online & Counter)** là một nền tảng hiện đại được thiết kế chuyên biệt để quản lý vận hành các tuyến xe giường nằm đường dài. Hệ thống hỗ trợ quy trình bán vé đa kênh, kết hợp giữa đặt vé trực tuyến (Online) và bán vé trực tiếp tại quầy (Counter).

## 👥 Các đối tượng sử dụng (Main Actors)

- **Khách hàng (Customer):** Tìm kiếm chuyến xe, lựa chọn vị trí giường nằm ưng ý và thanh toán trực tuyến qua cổng thanh toán.
- **Nhân viên (Staff):** Xử lý đặt vé cho khách mua trực tiếp tại bến xe, hỗ trợ chọn chỗ và xác nhận thanh toán tại quầy.
- **Tài xế (Driver):** Quản lý danh sách hành khách lên xe, thực hiện soát vé nhanh bằng mã QR và cập nhật trạng thái chuyến xe.
- **Quản trị viên (Admin):** Quản lý toàn bộ dữ liệu nền tảng bao gồm người dùng, đội xe, tuyến đường và lịch trình; theo dõi báo cáo doanh thu tổng thể.

## 🏗️ Kiến trúc Tổng thể (High-Level Architecture)

Hệ thống được xây dựng theo kiến trúc **Modular Monolith** (Đơn khối phân rã module). Đây là lựa chọn tối ưu cho đồ án tốt nghiệp, giúp cân bằng giữa sự đơn giản trong triển khai và tính rành mạch giữa các khối nghiệp vụ để dễ dàng mở rộng.

- **Frontend:** Ứng dụng Web đáp ứng (Responsive) được xây dựng bằng **React + Vite**, sử dụng **Tailwind CSS** để đạt được giao diện "sáng sạch" (Clean & Bright) và hiện đại.
- **Backend:** Hệ thống RESTful API phát triển trên nền tảng **Spring Boot**, tập trung cao độ vào tính toàn vẹn của giao dịch và xử lý đồng thời (Optimistic Locking) để đảm bảo không xảy ra tình trạng đặt trùng ghế.
- **Cơ sở dữ liệu:** Sử dụng **Microsoft SQL Server** để lưu trữ dữ liệu tập trung, đảm bảo tính ổn định và bảo mật cho thông tin tuyến đường, lịch trình và giao dịch vé.
- **Tích hợp bên thứ ba (Integrations):**
  - **Google Maps Platform:** Hỗ trợ gợi ý địa chỉ và hiển thị vị trí các trạm dừng trên bản đồ.
  - **Cổng thanh toán VNPAY:** Đảm bảo các giao dịch thanh toán trực tuyến được thực hiện an toàn và nhanh chóng.