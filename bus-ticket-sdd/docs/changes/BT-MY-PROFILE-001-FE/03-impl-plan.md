# Implementation Plan (Luồng Xử Lý và Tích Hợp)

## 1. Luồng dữ liệu và Đồng bộ React Context
```mermaid
sequenceDiagram
    participant User as Người dùng
    participant Page as MyProfilePage
    participant API as myProfileApi
    participant Context as AuthContext
    participant Header as InternalHeader

    User->>Page: Điền Họ tên & SĐT mới -> Bấm Lưu
    Page->>API: updateMyProfile(payload)
    API-->>Page: Trả về MyProfileResponse (Họ tên mới)
    Page->>Context: updateUser(payload)
    Note over Context: Cập nhật state cục bộ
    Context-->>Header: Re-render tự động
    Note over Header: Hiển thị tên mới tức thời
    Page->>User: Hiển thị thông báo Toast thành công
```

## 2. Giải pháp chống gọi trùng lặp API (StrictMode Double Fetch)
Để ngăn chặn gọi trùng lặp API khi React StrictMode render 2 lần trong môi trường phát triển:
- Sử dụng cờ hiệu `active` trong hook `useEffect` của trang `MyProfilePage.jsx`.
- Khi cleanup function được kích hoạt, cờ hiệu `active` được đặt thành `false`, loại bỏ các cập nhật state dư thừa trên các thread bị huỷ bỏ.

## 3. Quản lý Đóng mở Dropdown ở Header
Sử dụng hook `useEffect` đăng ký các sự kiện lắng nghe toàn cục:
- **Outside click**: Khi bắt được sự kiện `mousedown` trên `document`, kiểm tra nếu con trỏ chuột nằm ngoài vùng chứa `dropdownRef` thì tự động `setDropdownOpen(false)`.
- **Phím Escape**: Lắng nghe sự kiện `keydown` trên `document`, nếu `e.key === 'Escape'` thì đóng menu.
- **Navigation Click**: Khi người dùng click chọn liên kết chuyển hướng trong dropdown, lập tức đóng dropdown trước khi thực hiện chuyển hướng.
- **Ngăn chặn trồi/mất khung trên di động**: Vị trí menu được neo bằng lớp CSS `absolute right-0 mt-2` giúp hiển thị gọn gàng trên mobile 375px.
