# Tài liệu 02 - Routing & Sidebar Spec

## 1. Định tuyến Giao diện (React Router Configurations)
Định tuyến cổng điều hành tài xế được khai báo an toàn trong `src/App.jsx` bên trong Layout nội bộ (`InternalLayout`). Các route này được bọc ngoài bởi bộ lọc bảo mật an ninh `ProtectedRoute` để kiểm soát phân quyền an toàn:

```jsx
{/* Driver Portal routes: ADMIN, STAFF, DRIVER */}
<Route 
  path="driver/trips" 
  element={
    <ProtectedRoute allowedRoles={['ADMIN', 'STAFF', 'DRIVER']} redirectTo="/internal">
      <DriverPortalTripsPage />
    </ProtectedRoute>
  } 
/>
<Route 
  path="driver/trips/:tripId" 
  element={
    <ProtectedRoute allowedRoles={['ADMIN', 'STAFF', 'DRIVER']} redirectTo="/internal">
      <DriverPortalTripDetailPage />
    </ProtectedRoute>
  } 
/>
```

---

## 2. Đặc tả Logic Sidebar theo Vai trò (InternalSidebar.jsx)

### 2.1. Đối với vai trò Tài xế (`isDriver = true`)
Hệ thống tự động lọc sạch toàn bộ Sidebar chỉ giữ lại hai menu chính:
- **Chuyến của tôi:** Đường dẫn `/internal/driver/trips` (sử dụng icon `CalendarDays`).
- **Soát vé:** Đường dẫn `/internal/check-in` (sử dụng icon `QrCode`).
- **Mục đích:** Giúp tài xế tập trung lái xe và thực hiện soát vé nhanh nhất, giảm bớt sự quá tải thông tin trên thiết bị di động.

### 2.2. Đối với vai trò Quản lý (`isAdmin = true` hoặc `isStaff = true`)
- Sidebar giữ nguyên toàn bộ các tính năng quản lý cốt lõi của hệ thống (Trạm xe, Xe khách, Giá vé, Khách hàng, Thanh toán, Nhật ký soát vé...).
- Bổ sung thêm menu **"Điều hành chuyến xe"** dẫn tới `/internal/driver/trips` ở vị trí nổi bật bên cạnh mục "Tổng quan" để phục vụ công tác giám sát điều hành trực quan.
