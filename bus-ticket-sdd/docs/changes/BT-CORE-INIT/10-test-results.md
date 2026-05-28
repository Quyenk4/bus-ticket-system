# 📊 Test Results: BT-CORE-INIT

---

## 1. Kết quả kiểm thử Backend

- **Command**: `mvn clean test`
- **Build**: ✅ SUCCESS
- **Tests run**: 1
- **Failures**: 0
- **Errors**: 0
- **Spring Boot Context**: ✅ Loaded successfully (`Started BusTicketBeApplicationTests`)

---

## 2. Kết quả kết nối Hệ thống

- **Database**: ✅ HikariPool-1 initialized (SQL Server connected).
- **Tomcat**: ✅ Started on port 8080.
- **JPA Repositories**: ✅ Found 8 repositories.

---

## 3. Kiểm tra API Health

- **Endpoint**: `GET /api/v1/health`
- **Response Body**:
```json
{
  "status": "success",
  "message": "Backend is healthy",
  "data": "UP",
  "timestamp": "2026-05-14T20:42:05.123Z"
}
```

---

## 4. Kết quả kiểm thử Frontend

- **Command**: `npm run dev`
- **Status**: ✅ Running on `http://localhost:5173`.
- **API Call**: ✅ Successfully fetched data from Backend health endpoint.
