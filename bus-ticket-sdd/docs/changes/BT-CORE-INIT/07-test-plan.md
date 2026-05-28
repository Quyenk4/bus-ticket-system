# 🧪 Test Plan: BT-CORE-INIT

---

## 1. Unit/Integration Tests (Backend)
| ID | Scenario | Input | Expected Result |
|----|----------|-------|-----------------|
| TC-01 | Kiểm tra API Health | `GET /api/v1/health` | Trả về `status: "success"`, `data: "UP"`, kèm `timestamp`. |
| TC-02 | Kiểm tra kết nối DB | N/A | Log backend không báo lỗi kết nối SQL Server. |
| TC-03 | Kiểm tra Spring Context | `mvn test` | Build SUCCESS và logs báo context đã load. |

---

## 2. UI Tests (Frontend)
| ID | Scenario | Input | Expected Result |
|----|----------|-------|-----------------|
| TC-04 | Kiểm tra trang Home | Mở trình duyệt | Hiển thị trạng thái Backend từ API health. |
| TC-05 | Kiểm tra Axios Interceptor | Gọi API | Handle đúng format `status: "success"`. |

---

## 3. Environment Tests
| ID | Scenario | Action | Expected Result |
|----|----------|--------|-----------------|
| TC-06 | Kiểm tra `.env` Backend | Thay đổi `SERVER_PORT` | Backend lắng nghe đúng port đã cấu hình. |
| TC-07 | Kiểm tra `.env` Frontend | Thay đổi `VITE_API_BASE_URL` | Frontend gọi API tới base URL mới. |

---

## 4. Database Verification
- Đảm bảo 8 repositories được khởi tạo thành công bởi Spring Data JPA.
