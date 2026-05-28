# Ma trận Truy vết (Traceability Matrix)

| Yêu cầu (00-request) | Đặc tả (02-spec) | Thực thi (03-impl-plan) | Kịch bản Test (08-testcases) | Trạng thái |
|---|---|---|---|---|
| QL Thông tin xe khách cơ bản | Mục 1 (Bus Entity) | `Bus.java`, `BusRequest.java` | TC_BUS_01, TC_BUS_05 | Hoàn thành |
| Tự sinh sơ đồ ghế xe | Mục 5 (Sinh sơ đồ) | `BusSeatGenerationServiceImpl` | TC_BUS_01 | Hoàn thành |
| Cập nhật sơ đồ ghế xe | Mục 2 (PUT endpoint) | `BusServiceImpl` | TC_BUS_05 | Hoàn thành |
| Xóa mềm đồng bộ | Mục 1 & 2 | `BusServiceImpl.changeStatus` | TC_BUS_07 | Hoàn thành |
| Phân quyền | Mục 3 (Quy tắc) | `BusController` | TC_BUS_02, TC_BUS_06 | Hoàn thành |
| Tìm kiếm và Lọc | Mục 2 (GET endpoint) | `BusRepository` | TC_BUS_08 | Hoàn thành |
