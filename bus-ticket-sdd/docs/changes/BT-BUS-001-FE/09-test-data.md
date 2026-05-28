# Test Data (Dữ liệu kiểm thử) | BT-BUS-001-FE

Các tài khoản phục vụ kiểm thử (mặc định đã được cung cấp qua Seed Script):

| Account Role | Email | Password | Quyền Hạn (Frontend) |
|-------------|-----------------------|-----------|----------------------|
| ADMIN       | `admin@busticket.com` | `123456`  | CRUD (Tạo, Sửa, Trạng thái) |
| STAFF       | `staff@busticket.com` | `123456`  | Chỉ xem (Read-only) |
| DRIVER      | `driver1@busticket.com`| `123456` | Bị chặn truy cập |
| CUSTOMER    | `customer@busticket.com`| `123456` | Bị chặn truy cập |

Dữ liệu giả lập phục vụ form Thêm mới:
- **Xe Giường Nằm:** Mã: `SLEEPER-01`, Tên: `Thành Bưởi SG-DL`, Biển số: `51B-123.45`, Loại xe: `SLEEPER`, Số ghế: 40.
- **Xe Limousine:** Mã: `LIMO-VIP-02`, Tên: `Limousine Hà Nội - Sapa`, Biển số: `29H-987.65`, Loại xe: `LIMOUSINE`, Số ghế: 34.
