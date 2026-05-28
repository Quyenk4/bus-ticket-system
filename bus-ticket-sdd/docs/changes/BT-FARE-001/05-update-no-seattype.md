# Simplify Fare Logic: Remove SeatType Pricing

Yêu cầu thay đổi nghiệp vụ:
Đồ án không cần giá vé theo loại ghế.
Mặc định tất cả ghế trong cùng một xe/chuyến có cùng giá.

Vì vậy, Fare Management phải được đơn giản hóa:
Fare = Route + BusType + Price
Không dùng SeatType trong Fare nữa.

## Backend Changes:
- Bỏ `seatType` khỏi Entity `Fare`.
- Thay đổi Validation: Uniqueness check chỉ dùng `routeId` + `busType`.
- Sửa đổi API Suggest Fare: `/api/v1/fares/suggest?routeId=...&busType=...`

## Frontend Changes:
- Bỏ trường `Loại ghế` trong `FareFormModal`, `FareTable`, `SuggestFareCard`, và bộ lọc tìm kiếm.
- Khi tạo chuyến xe mới (`TripFormModal`), form sẽ tự động gọi API `suggestFare({routeId, busType})` mỗi khi người dùng chọn Tuyến đường và Xe. Nếu có giá đề xuất, trường `ticketPrice` sẽ tự động được điền và hiển thị thông báo.

## Chú ý:
`SeatType` vẫn có thể tồn tại trong các domain khác như `BusSeat` hay `TripSeat` để dùng cho giao diện (layout) đồ họa. Tuy nhiên nó sẽ không còn tham gia vào nghiệp vụ định giá.
