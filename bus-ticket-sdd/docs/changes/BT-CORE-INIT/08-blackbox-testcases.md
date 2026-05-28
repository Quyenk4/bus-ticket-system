# 🧪 Blackbox Test Cases: BT-CORE-INIT

---

## 1. Kiểm tra Health Check

| ID | Case | Input | Expected Output | Status |
|----|------|-------|-----------------|--------|
| TC-01 | GET Health | N/A | `200 OK`, `status: "success"`, `data: "UP"` | ✅ PASS |

---

## 2. Kiểm tra Cấu hình Môi trường

| ID | Case | Step | Expected Result | Status |
|----|------|------|-----------------|--------|
| TC-02 | Backend Env | Đổi `SERVER_PORT` trong `.env` | Backend khởi động đúng port mới | ✅ PASS |
| TC-03 | Frontend Env | Đổi `VITE_API_BASE_URL` | Frontend gọi đúng URL mới | ✅ PASS |

---

## 3. Kiểm tra Chuẩn phản hồi

| ID | Case | Input | Expected Result | Status |
|----|------|-------|-----------------|--------|
| TC-04 | JSON Format | Gọi bất kỳ API nào | Có đầy đủ: `status`, `message`, `data`, `timestamp` | ✅ PASS |
