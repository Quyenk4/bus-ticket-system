# Checklist Đánh giá (Review Checklist)

## Code Quality
- [x] Code tuân thủ coding convention (CamelCase, đặt tên rõ ràng).
- [x] Đã sử dụng `@PreAuthorize` để phân quyền đúng theo đặc tả chưa?
- [x] Có handle Soft Delete đúng đắn (loại trừ các bản ghi có `deletedAt != null`) không?

## Business Logic
- [x] Sơ đồ ghế sinh ra có đúng thuật toán tầng/hàng/cột tương ứng với loại xe không?
- [x] Chặn sửa loại xe / số ghế khi xe đã có `Trip` chưa?
- [x] Trạng thái xóa mềm xe có được đồng bộ xuống các ghế liên quan không?

## Performance
- [x] Sử dụng Query tự nhiên không gây ra n+1 hay proxy issues.
