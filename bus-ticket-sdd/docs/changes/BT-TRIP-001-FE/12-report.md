# REPORT

**Thời gian hoàn thành**: 21/05/2026
**Mô-đun**: Frontend Trip Management (BT-TRIP-001-FE)

## Tổng quan
Giao diện quản lý chuyến xe (Trip Management) trên Internal Portal đã được thực hiện thành công, tích hợp đầy đủ cùng Backend API và tuân thủ các rule UI/UX & RBAC của hệ thống.

## Các hạng mục đã hoàn thành
1. **API Integration**: Cài đặt `tripApi.js` hỗ trợ đầy đủ CRUD, cập nhật Status, Toggle Active, Fetch Sơ đồ ghế.
2. **Routing & Menu**: Tích hợp `/internal/admin/trips` vào `App.jsx` và `InternalSidebar.jsx`.
3. **Trip Management Page**: Giao diện dạng list kết hợp thanh công cụ filter tối ưu, sử dụng các dropdown (Route, Bus, Driver) để dễ dàng tra cứu. 
4. **Trip Form Modal**: Tự động load Option (chỉ lấy tài xế đang Available). Block tính năng Edit nếu chuyến xe đã qua giai đoạn `SCHEDULED`. Hỗ trợ parse Date ISO qua Input Native HTML5.
5. **Trip Detail Page**: Trình bày thông tin chuyến, thông số ghế (tổng, trống, đặt, block). Tích hợp Button chuyển Status mượt mà, chỉ hiện các action hợp lệ.
6. **Seat Visualizer**: Giao diện chia tầng (Floor) và trực quan hóa từng ghế trên giao diện lưới với màu sắc trực quan (Trống/Đang giữ/Đã đặt/Khóa).
7. **Bảo mật Role (RBAC)**: STAFF vẫn thấy toàn bộ tính năng và màn hình nhưng không click được các button Submit/Edit/Change Status nhờ cơ chế disable tooltip.

Hệ thống Frontend đã build `npm run build` thành công, không gặp lỗi cú pháp hay thiếu library.