# 🔍 Traceability Matrix - BT-FINAL-UX-POLISH-001
## Ma trận truy vết yêu cầu làm mịn và đồng bộ hóa giao diện

---

### 1. Bản đồ ma trận truy vết (Traceability Map)

| Mã yêu cầu | Hồ sơ Spec | Thành phần Code | Nhật ký kiểm thử | Báo cáo nghiệm thu |
| :--- | :--- | :--- | :--- | :--- |
| **BT-FINAL-UX-POLISH-001** | `02-spec.md` | `CustomerHomePage.jsx`<br>`CustomerFooter.jsx` | `10-test-results.md` | `12-report.md` |

---

### 2. Điểm ánh xạ mã nguồn chi tiết (Implementation Mapping Details)

#### 2.1. Nút bấm chết & Chuyển hướng
*   **Yêu cầu**: Sửa các nút chết trên trang chủ.
*   **Hiện thực hóa**: `CustomerHomePage.jsx` dòng 194-198 và dòng 212-216 sử dụng `navigate` để chuyển tiếp.
*   **Liên kết Spec**: [02-spec.md #2.1 (Bản sửa đổi Trang chủ)](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-FINAL-UX-POLISH-001/02-spec.md#L18-L23).

#### 2.2. Neo liên kết chết ở Footer
*   **Yêu cầu**: Khắc phục các thẻ `a href="#"` ở Footer.
*   **Hiện thực hóa**: `CustomerFooter.jsx` dòng 27-35 và dòng 82-86 sửa đổi các tham số `href` và `Link to`.
*   **Liên kết Spec**: [02-spec.md #2.2 (Bản sửa đổi Chân trang)](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-FINAL-UX-POLISH-001/02-spec.md#L25-L28).
