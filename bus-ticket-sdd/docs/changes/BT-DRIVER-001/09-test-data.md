# 09 - Dữ Liệu Kiểm Thử (Test Data)

Sử dụng bộ dữ liệu giả lập (Mock data) realistic bám sát thực tế môi trường vận hành tại Việt Nam để seed vào Database (trong môi trường non-prod).

1. **Nguyễn Văn Hải**
   - Mã: DRV-HCM-001
   - Bằng lái: Hạng E
   - Số GPLX: LCN-HCM-001
   - SĐT: 0901234567
   - Trạng thái: Kích hoạt (active), Sẵn sàng (available)

2. **Trần Quốc Hùng**
   - Mã: DRV-DN-002
   - Bằng lái: Hạng D
   - Số GPLX: LCN-DN-002
   - Trạng thái: Kích hoạt, Đang bận (available=false)

3. **Lê Minh Đức**
   - Mã: DRV-HN-003
   - Bằng lái: Hạng FC
   - Số GPLX: LCN-HN-003
   - Trạng thái: Kích hoạt, Sẵn sàng

4. **Huỳnh Văn Bánh**
   - Mã: DRV-BD-005
   - Bằng lái: Hạng C
   - Số GPLX: LCN-BD-005
   - Trạng thái: Nghỉ việc (active=false, available=false)

*(Chi tiết đầy đủ xem thêm tại `DriverSeeder.java` - Tổng cộng có 10 drivers bao phủ đủ các case active/inactive, available/unavailable).*
