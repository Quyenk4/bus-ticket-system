# Kế Hoạch Triển Khai (Implementation Plan)

## 1. Api Integration
Tạo `src/api/stationApi.js` chứa các hàm API calls. Định nghĩa các methods gọi tương ứng HTTP methods, truyền đúng URL và Body.

## 2. Layout Foundation
Xây dựng `InternalLayout`, `InternalHeader`, `InternalSidebar` làm nền tảng layout dashboard chuyên nghiệp. Layout này sẽ được bọc ngoài toàn bộ các route bắt đầu bằng `/internal/*`. Trang Dashboard hiện tại sẽ được refactor để sử dụng Layout này.

## 3. Station Management Page
Hiển thị Table với các columns: Code, Name, Tỉnh/Thành, Trạng thái (hiển thị Status Badge màu tương ứng) và Cột Hành động. Bọc hành động bằng logic kiểm tra Role (nếu role không phải ADMIN, các nút tạo/sửa/đổi trạng thái sẽ bị `disabled`).

## 4. Station Detail Page
Thiết kế trang có breadcrumb, tiêu đề, và nội dung gồm 2 tab: Điểm đón và Điểm trả. Gọi API để tải chi tiết Station, và các API tương ứng để tải điểm đón/trả.

## 5. Form Modals
Tạo Form validation (kiểm tra rỗng, latitude/longitude là số) cho Bến xe và Điểm. Các input lat/lng sử dụng input text HTML cơ bản.

## 6. Route Configuration
Trong `App.jsx`, cài đặt `ProtectedRoute` cho các page này, giới hạn danh sách role.
