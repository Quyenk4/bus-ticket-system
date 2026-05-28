# Quyền Chuyên Bán Vé Xe — Design & Prototype Guide

Thư mục này dùng để lưu toàn bộ prototype export từ Stitch cho hệ thống Quyền Chuyên Bán Vé Xe.

Mục tiêu:

- Quản lý prototype Customer Web và Internal Web
- Đồng bộ giao diện toàn hệ thống
- Hỗ trợ AI Agent/frontend developer code đúng UI
- Mapping rõ ràng giữa Prototype ↔ Frontend

---

# 1. Branding Hệ Thống

## Tên thương hiệu chính thức

- Quyền Chuyên Bán Vé Xe

## Phong cách thương hiệu

- Nhà xe công nghệ hiện đại
- Đặt vé nhanh
- Chuyên nghiệp
- Dễ sử dụng
- Phù hợp người dùng Việt Nam

## Logo

Sử dụng logo chính thức đã thiết kế:

- Tông xanh navy
- Accent vàng/gold
- Biểu tượng xe + hành trình

Logo cần đồng bộ trên:

- Customer Web
- Internal Web
- Navbar
- Sidebar
- Vé điện tử
- QR Ticket
- Payment UI

Không sử dụng:

- VéXeNhanh
- Bus Ticket System

trong production UI.

---

# 2. Quy Tắc Màu Sắc

## Primary Color

- Navy Blue
- `#0A2E6D`

## Accent Color

- Gold / Yellow
- `#E8B12D`

## CTA Color

- Orange
- `#C96B3B`

## Background

- `#F5F7FB`

## Border

- `#DDE3EC`

---

# 3. Typography

Font sử dụng:

- Inter
- Roboto

Ưu tiên:

- Dễ đọc
- Hiện đại
- Hỗ trợ tiếng Việt tốt

---

# 4. Customer Web

Bao gồm:

- Đăng nhập
- Đăng ký
- Tìm chuyến
- Chọn ghế
- Thanh toán VNPay Sandbox
- Vé điện tử QR
- Lịch sử vé
- Hồ sơ khách hàng

## Lưu ý

- Chỉ sử dụng VNPay Sandbox
- Không dùng MoMo
- Không dùng QR Banking khác
- Có Google Maps placeholder

---

# 5. Internal Web

Dành cho:

- Admin
- Nhân viên
- Tài xế

Bao gồm:

- Dashboard
- Quản lý chuyến
- Bán vé tại quầy
- Check-in QR
- Quản lý booking
- Báo cáo

---

# 6. Quy Tắc Prototype

Mỗi màn hình nên chứa:

```text
screen.png
code.html
assets/
```

## Ý nghĩa

- `screen.png`: ảnh prototype export từ Stitch
- `code.html`: HTML export từ Stitch
- `assets/`: icon, ảnh phụ, logo, QR...

---

# 7. Nguyên Tắc Frontend

Frontend sử dụng:

- React
- Vite
- TailwindCSS

Prototype chỉ dùng để:

- tham chiếu UI
- tham chiếu UX
- tham chiếu layout

Không copy nguyên HTML từ Stitch vào production.

Frontend phải:

- component hóa
- reusable
- responsive
- clean architecture

---

# 8. Quy Tắc UI

## Customer Web

- Mobile responsive
- Booking flow đơn giản
- CTA rõ ràng

## Internal Web

- Sidebar cố định
- Dashboard rõ ràng
- Table dễ quản lý

---

# 9. Quy Tắc Ngôn Ngữ

Ưu tiên tiếng Việt:

- Đăng nhập
- Đăng ký
- Tìm chuyến
- Lịch sử

Không dùng:

- Login
- Register
- History
- Support

trong production UI.
