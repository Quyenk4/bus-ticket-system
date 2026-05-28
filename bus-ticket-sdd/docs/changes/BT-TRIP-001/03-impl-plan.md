# Implementation Plan

Quá trình phát triển được thực thi tuần tự theo các bước:

**Phase 1: Database & Entities**
- Tạo Enums: `TripStatus`, `TripSeatStatus`.
- Tạo Entity `Trip` có quan hệ với `Route`, `Bus`, `Driver`.
- Tạo Entity `TripSeat` với quan hệ với `Trip` và `BusSeat`.

**Phase 2: Error Codes & DTOs**
- Update `ErrorCode.java` với các lỗi check overlap và validate (e.g. `TRIP_CODE_ALREADY_EXISTS`, `DRIVER_ALREADY_ASSIGNED`).
- Code các class Request/Response DTO, dùng Flattening design cho `TripResponse`.

**Phase 3: Repositories**
- `TripRepository`: Viết Native/JPQL để kiểm tra `existsOverlappingBus` và `existsOverlappingDriver`.
- `TripSeatRepository`: Query theo thứ tự hiển thị của Grid (floorNo -> rowIndex -> columnIndex).

**Phase 4: Services**
- Cài đặt `TripServiceImpl`.
- Focus vào logic tạo Snapshot cho `TripSeat` khi POST.
- Xử lý check transition khi Update Status.

**Phase 5: Controller & Authorization**
- Định tuyến các API REST.
- Set rule: `hasAnyAuthority('ADMIN', 'STAFF')` cho Read. `hasAuthority('ADMIN')` cho Write.

**Phase 6: Testing & SDD**
- Chạy Maven Test
- Bổ sung tài liệu SDD.
