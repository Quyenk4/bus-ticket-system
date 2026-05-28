# 🌿 Quy trình Git (Git Workflow)

Tài liệu này hướng dẫn cách quản lý mã nguồn và nhánh.

---

## 1. Cấu trúc Nhánh (Branching Model)

- **main**: Code ổn định, đã qua kiểm thử và sẵn sàng deploy production.
- **develop**: Nhánh phát triển chính. Code từ các feature branch sẽ được merge vào đây.
- **feature/[ticket-id]**: Nhánh phát triển tính năng mới (VD: `feature/BT-CORE-INIT`).
- **hotfix/[issue-id]**: Nhánh sửa lỗi khẩn cấp trên production.

---

## 2. Quy tắc đặt tên Commit

Format: `[ticket-id] Short description`

Ví dụ:
- `[BT-CORE-INIT] Setup base architecture`
- `[SA-AUTH-001] Fix login validation`

---

## 3. Quy trình Merge (Pull Request)

1. Tạo PR từ `feature/` vào `develop`.
2. Kiểm tra Checklist:
   - [ ] Code tuân thủ `coding.md`.
   - [ ] Có Unit Test đầy đủ.
   - [ ] Không có bug nghiêm trọng.
   - [ ] Đã cập nhật documentation nếu cần.
3. Cần ít nhất 1 người review và approve.

---

## 4. Các hành động bị CẤM (Forbidden Operations)

- ❌ Force push vào nhánh `main` hoặc `develop`.
- ❌ Commit trực tiếp vào `main`.
- ❌ Merge code chưa qua kiểm thử hoặc đang lỗi.

---

## 5. Ticket Mapping

Mỗi commit và nhánh phải tương ứng với một ticket trong hệ thống quản lý công việc (VD: Jira hoặc thư mục `docs/changes/`).
