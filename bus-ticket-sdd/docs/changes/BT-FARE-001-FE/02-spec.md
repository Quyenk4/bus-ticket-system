# 02-spec.md
## Đặc tả kỹ thuật
- **Layout**: Sử dụng `InternalLayout` cùng cấu trúc `Sidebar` nội bộ.
- **Components**: UI bám sát thiết kế Tailwind của `StationManagementPage`. 
- **Roles**: STAFF chỉ được view, suggest, và tìm kiếm. ADMIN có toàn quyền thêm sửa xóa.
- **Mặt định Tiền tệ**: Cứng `VND`.
- **Formatting**: Hiển thị bảng giá bằng `Intl.NumberFormat('vi-VN')`.
