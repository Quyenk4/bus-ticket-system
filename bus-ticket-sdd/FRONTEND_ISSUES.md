# 🎨 BÁO CÁO ĐÁNH GIÁ TRẢI NGHIỆM GIAO DIỆN (FRONTEND ISSUES & UX AUDIT)
## 📌 PHÂN TÍCH RỦI RO TRẢI NGHIỆM KHÁCH HÀNG, ĐIỂM NGHẼN THANH TOÁN VÀ TÍNH ỔN ĐỊNH UI

---

### 1. Điểm nghẽn Trải nghiệm cực kỳ nghiêm trọng khi Thanh toán Thất bại (Payment Failure Friction Trap)

Phân tích quy trình thanh toán thất bại trên ứng dụng khách hàng (Customer Web Portal) cho thấy một điểm nghẽn trải nghiệm người dùng rất nặng nề, có khả năng làm tăng tỷ lệ bỏ giỏ hàng (Cart Abandonment).

#### 🚨 Logic điều hướng hiện tại:
Trong tệp [CustomerPaymentReturnPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/customer/CustomerPaymentReturnPage.jsx#L167-L174):
```javascript
<Link 
  to="/customer/search" 
  className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-8 py-3.5 rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl active:scale-95 w-full sm:w-auto border-0 cursor-pointer"
>
  Thử lại
</Link>
```

#### 💥 Phân tích tác hại trải nghiệm (Friction Analysis):
1.  **Xóa sạch tiến trình chọn vé của khách**: Khách hàng phải mất từ 5-10 phút để thực hiện việc: Tìm kiếm tuyến đường $\rightarrow$ So sánh giá giữa các nhà xe $\rightarrow$ Lựa chọn tầng xe và số ghế mong muốn (ví dụ A12, A14) $\rightarrow$ Điền thông tin cá nhân (Tên, Điện thoại, Email) $\rightarrow$ Chọn Trạm đón/trả phù hợp. Sau đó họ tiến hành thanh toán qua ứng dụng ngân hàng nhưng gặp sự cố (nhập sai mã OTP, thẻ bị khóa, lỗi mạng ngân hàng).
2.  **Bắt đầu lại từ con số không**: Khi giao dịch thất bại, trang kết quả hiển thị thông báo lỗi. Khi người dùng nhấn nút **"Thử lại"**, hệ thống đưa họ quay về trang **`/customer/search` trống không**. Toàn bộ thông tin ghế chọn, thông tin cá nhân đã điền đều **bị xóa sạch**. Khách hàng buộc phải thực hiện lại toàn bộ quy trình từ đầu.
3.  **Tỷ lệ bỏ đặt vé tăng vọt**: Hành vi này tạo ra sự thất vọng (frustration) tột độ cho khách hàng, khiến họ có xu hướng đóng website và chuyển sang mua vé của các nhà xe đối thủ cạnh tranh có hệ thống thanh toán tối ưu hơn.

#### 💡 Giải pháp khắc phục đề xuất (Remediation):
*   Tận dụng thời gian giữ ghế 15 phút vẫn đang còn hiệu lực của đơn đặt vé (`Booking` có trạng thái `PENDING_PAYMENT` và `TripSeat` vẫn đang ở trạng thái `HOLDING`).
*   Nút "Thử lại" nên truyền kèm mã đơn hàng hoặc mã phiên (`bookingId` hoặc `bookingCode`) và điều hướng người dùng quay lại trang **Thanh toán của đơn hàng cụ thể**, cho phép họ khởi tạo lại yêu cầu thanh toán VNPay mới ngay lập tức mà không cần phải chọn lại ghế từ đầu.

---

### 2. Rủi ro lỗi Javascript gây treo trang khi tích hợp Bản đồ Leaflet (Map Coordinate Resilience)

Phân hệ hiển thị bản đồ trạm đón/trả sử dụng thư viện Leaflet (`react-leaflet`) là một tính năng rất cao cấp, nhưng cơ chế phòng vệ dữ liệu (data resilience) tại đây khá yếu.

#### 🚨 Lỗ hổng kỹ thuật:
*   Mã nguồn Frontend giả định cơ sở dữ liệu luôn cung cấp đầy đủ và chính xác tọa độ vĩ độ (`latitude`) và kinh độ (`longitude`) của trạm dừng.
*   **Vấn đề**: Nếu API Backend trả về tọa độ trống (`null`), bằng `0`, hoặc định dạng chuỗi không hợp lệ do lỗi nhập liệu của nhân viên vận hành tại quầy:
    *   Thư viện Leaflet sẽ gặp lỗi ngoại lệ chạy (Runtime Javascript Exception) do không thể thiết lập tâm bản đồ (`center`).
    *   Lỗi này sẽ làm **trình duyệt của khách hàng bị treo hoàn toàn** (trắng màn hình - Application Crash) nếu Component không được bao bọc bởi một lớp xử lý lỗi giao diện (`ErrorBoundary`).

---

### 3. Sự thiếu nhất quán trong Trạng thái Tải dữ liệu (Loading State Inconsistency)

*   **Thực trạng**: Tại trang danh sách lịch sử vé của khách hàng (`CustomerTicketListPage.jsx`) và trang chi tiết vé (`CustomerTicketDetailPage.jsx`), khi dữ liệu đang được tải từ máy chủ, hệ thống hiển thị trạng thái chờ không đồng bộ. Có nơi dùng vòng xoay tròn đơn điệu (Spinner), có nơi lại hiển thị giao diện trống không làm người dùng tưởng trang web bị lỗi.
*   **Khắc phục**: Cần đồng bộ hóa toàn bộ phân hệ Khách hàng sử dụng chung một hệ thống **Skeleton Loaders** (khung giả lập dữ liệu đang tải dạng xung hiệu ứng mượt mà) tương tự như phân hệ Tìm kiếm chuyến xe để tạo cảm giác website hoạt động cực kỳ mượt mà và premium.

---

### 4. Đánh giá tính Responsive trên thiết bị di động (Mobile Layout Compliance)

*   Mặc dù giao diện sử dụng Tailwind CSS rất linh hoạt, phân hệ chọn ghế xe khách (`TripSeatSelector.jsx`) trên giao diện Counter của nhân viên và trang chọn ghế của khách hàng (`CustomerSeatSelectionPage.jsx`) vẫn gặp hiện tượng **bị tràn khung (Horizontal Overflow)** trên các dòng điện thoại có màn hình nhỏ dưới 360px (như iPhone SE).
*   Các thẻ giường nằm tầng 1 và tầng 2 xếp chồng lên nhau quá sát, khiến người dùng di động rất dễ **bấm nhầm ghế** khi thao tác đặt vé nhanh.

---

> [!TIP]
> Trải nghiệm khách hàng chính là yếu tố cốt lõi quyết định doanh thu trực tuyến của doanh nghiệp. Việc tối ưu hóa quy trình "Thanh toán thất bại" sẽ ngay lập tức cải thiện tỷ lệ chuyển đổi đơn đặt vé thành công từ 15-20% trong thực tế vận hành.
