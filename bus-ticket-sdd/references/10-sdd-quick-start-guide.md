# 0. Kết luận trước về việc áp dụng SDD vào mã nguồn sẵn có

Vì người mới thường dễ bị mắc kẹt, cách an toàn nhất là tổ chức theo thứ tự sau:

**“Điều kiện tiên quyết → Đặc tả → Quy tắc → Kế hoạch → Góc nhìn review → Triển khai → Xác minh → Báo cáo → Bảo trì định kỳ”**

**Thứ tự tổng thể khuyến nghị (Giai đoạn 0–9):**

1. **(Giai đoạn 0) Tạo guardrail và nơi lưu trữ trước (`.claude/` và `docs/`)**
2. **(Giai đoạn 1) Làm chắc đặc tả thành “dạng có thể triển khai” (bao gồm cả AC)**
3. **(Giai đoạn 2) Rút ra và thống nhất “các quy tắc cần bảo vệ” và “hiểu biết hiện tại” từ mã nguồn hiện có**
4. **(Giai đoạn 3) Tạo và thống nhất kế hoạch triển khai + phân tích tác động**
5. **(Giai đoạn 4) Tạo và thống nhất các góc nhìn/checklist review**
6. **(Giai đoạn 5) Triển khai → Claude tự kiểm tra → Codex review → con người review → sửa**
7. **(Giai đoạn 6) Triển khai test (FE UT / BE UT / API IT / E2E) → tự kiểm tra → review**
8. **(Giai đoạn 7) Tạo đặc tả black-box test + dữ liệu (unit + integration) → tự kiểm tra → review**
9. **(Giai đoạn 8) Xuất báo cáo (tóm tắt thay đổi, phạm vi ảnh hưởng, góc nhìn & kết quả, kết quả test) rồi đóng**
10. **(Giai đoạn 9) Bảo trì định kỳ: thường xuyên kiểm kê `.claude/`, `docs/architecture/`, `docs/standards/` và cập nhật khi cần** (← mục được thêm lần này)

> Có thể hình dung như sau:
>
> * Giai đoạn 0–2 là “lập quy tắc an toàn công trường và bản vẽ”
> * Giai đoạn 3–5 là “kế hoạch thi công → hạng mục kiểm tra → thi công → kiểm tra giữa kỳ → nghiệm thu cuối”
> * Giai đoạn 6–7 là “tự động hóa kiểm thử và nghiệm thu khách hàng (black-box)”
> * Giai đoạn 8 là “báo cáo hoàn công”
> * Giai đoạn 9 là “kiểm tra định kỳ (bảo trì nhà cửa: dột / dây điện / cập nhật quy tắc)”

---

# 1. Kiến thức thuật ngữ cơ bản (Người mới thường mắc ở đây)

## 1-1. AC là gì?

**AC = Acceptance Criteria.**
Nói ngắn gọn, đây là **định nghĩa Done** — danh sách các **điều kiện có thể kiểm thử mô tả điều gì phải đúng thì công việc mới được xem là hoàn thành**.

* Ví dụ xấu (mơ hồ): “Cải thiện đăng nhập”
* Ví dụ tốt (AC):

  * AC-1: Nếu người dùng đăng nhập bằng ID/password đúng, họ sẽ được chuyển đến dashboard.
  * AC-2: Nếu người dùng đăng nhập bằng mật khẩu sai, sẽ hiển thị thông báo lỗi.
  * AC-3: Sau 5 lần thất bại liên tiếp, tài khoản bị khóa trong 10 phút.
  * AC-4: Không thay đổi API specification hiện có (giữ tương thích).
  * AC-5: Hoạt động trên các trình duyệt chính (Chrome/Edge).

**AC là “xương sống” của đặc tả.**
Nếu bạn liên kết mọi thứ phía sau — **kế hoạch triển khai**, **góc nhìn review**, **tests**, **black-box**, và **báo cáo** — với AC, toàn bộ quy trình sẽ giữ được tính nhất quán.

---

## 1-2. UT / IT / E2E (hiểu sơ lược)

* **UT (Unit Test):** kiểm thử ở cấp độ function/class/component

  * FE UT: component React/Vue và các đơn vị logic
  * BE UT: service/use case/domain logic
* **IT (Integration Test):** kiểm thử sự kết nối của nhiều thành phần (API–DB, v.v.)
* **E2E:** kiểm thử gần với thao tác thực tế của người dùng (ví dụ: Playwright)

---

# 2. Claude Code (VS Code) làm được gì? (Vì sao người mới cảm thấy an toàn)

Claude Code extension cho VS Code rất mạnh ở **Plan review**, **diff review**, và **@ reference**.

* **Plan review** (nó xuất kế hoạch trước; bạn có thể chỉnh/sửa/check trước khi chấp nhận)
* Đề xuất thay đổi trong **diff song song** để bạn approve
* Bạn có thể tham chiếu file và line range bằng **@ mention**
* Hỗ trợ nhiều tab và quản lý lịch sử ([Claude Code][1])

> Gợi ý cho người mới:
> Hãy bắt đầu với **Plan mode** + **auto-apply OFF (không tự động chấp nhận)**,
> và luôn xác nhận thay đổi bằng diff.
> (Khái niệm Plan mode cũng đã được tài liệu chính thức mô tả rõ.) ([Claude Code][2])

---

# 3. Có thể “đưa file” cho Claude Code không? (Có, nhưng cách đưa rất quan trọng)

## 3-1. Cơ bản trong VS Code Extension

Trong VS Code extension, vùng bạn chọn sẽ tự động trở thành context, và bạn cũng có thể tham chiếu line range như `@file#Lx-Ly`. ([Claude Code][1])
Điều này giúp dễ dàng đưa vào **chỉ phần cần thiết**, giảm ô nhiễm ngữ cảnh.

---

## 3-2. Nếu đặc tả ở dạng MS Office (Word/Excel/PowerPoint): Trích xuất text sẽ tốt hơn “đưa nguyên bản”

Với người mới, cách tốt nhất thường là một trong hai cách sau:

### Phương pháp A (chắc chắn): Chuyển Office → Markdown (tạo phiên bản text đã trích xuất)

* Word: docx → md
* Excel: chuyển thành CSV (theo từng sheet)
* PowerPoint: rút thành outline (tiêu đề + ý chính)

### Phương pháp B (đúng như bạn yêu cầu): Phân tích một lần bằng ChatGPT → định dạng thành “Spec Pack (đặc tả sẵn sàng triển khai)” → đưa cho Claude Code

* ChatGPT: mạnh ở phân tích tài liệu, cấu trúc hóa và rút AC
* Claude Code: mạnh ở làm việc với repo (lập kế hoạch, triển khai, kiểm thử)

> Phép so sánh:
> Bản gốc Office là “hợp đồng (hình thức cũng quan trọng)”
> Còn Spec Pack là “hướng dẫn thi công tại công trường (có thể làm ngay không do dự)”
> Điều công trường cần là cái thứ hai.

---

# 4. Với mã nguồn sẵn có, có nên tạo standard/rule trước khi triển khai không? (Về cơ bản là có, nhưng hãy “bắt đầu mỏng”)

Cảm giác của bạn là đúng.
Nhưng nếu tạo sổ tay quy tắc quá to ngay từ đầu, bạn sẽ có một đống quy tắc mà chẳng ai theo.

Cách thắng là:

* **Bắt đầu chỉ với các “quy tắc chống tai nạn” tối thiểu**
* Mở rộng dần khi vận hành (cập nhật qua các lần kiểm kê ở Giai đoạn 9)

---

# 5. “skills” và “rules” có khác nhau không? (Có — vai trò khác nhau)

Trong khái niệm của Claude Code extension (plugin), các thành phần được tách riêng:

* **Skills:** shortcut dạng `/name` (workflow/quy trình). Có thể phân phối qua plugin. ([Claude Code][3])
* **Agents:** sub-agent chuyên biệt (phân vai). Có thể phân phối qua plugin. ([Claude Code][3])
* **Hooks:** tự động hóa bắt buộc chạy theo sự kiện (guardrail cưỡng chế). ([Claude Code][4])
* **Rules / `CLAUDE.md`:** điều kiện tiên quyết của dự án (“hiến pháp” / etiquette). Nếu đặt dưới `.claude/` thì có thể chia sẻ ở quy mô dự án. ([Claude Code][5])

Phép so sánh:

* rules = luật giao thông (luôn phải tuân thủ)
* skills = công thức nấu ăn (quy trình cho nhiệm vụ cụ thể)
* hooks = thiết bị an toàn trong nhà máy (quên vẫn bị chặn)
* agents = thợ chuyên môn (thợ điện, thợ nước, v.v.)
* `CLAUDE.md` = sổ tay công trường (đọc đầu tiên)

---

# 6. Vấn đề “Docs: Mỗi lần thay đổi thì update? Hay cứ tăng dần?” (Hãy quy định rõ rule vận hành)

Đây là trọng tâm trong câu hỏi của bạn.

## 6-1. Kết luận: Cách khuyến nghị là “hai tầng”

### (1) Living Docs (living documentation) = về cơ bản là cập nhật

Ví dụ:

* `docs/architecture/` (cấu trúc tổng thể, luồng chính)
* `docs/standards/` (coding standards, chính sách test, security standards)

Các tài liệu này phải luôn phản ánh sự thật mới nhất, nên bạn **cập nhật** chúng.

### (2) Change Package (deliverable theo từng thay đổi) = về cơ bản là tích lũy

* `impl-plan.md`
* `review-checklist.md`
* `self-review.md`
* `test-plan.md`
* `blackbox-testcases.md`
* `report.md`

Đây là **bằng chứng** cho việc đã làm gì trong thay đổi đó, nên mạnh hơn nếu chúng **được tích lũy lại**.

---

## 6-2. Cách “tích lũy” được khuyến nghị: thư mục theo ticket + tên file cố định

Thay vì nhân file theo ngày trong tên file, việc tìm kiếm sẽ dễ hơn nếu chia theo thư mục và giữ tên file cố định bên trong.

**Ví dụ:**

* `docs/changes/ABC-123/spec-pack.md`
* `docs/changes/ABC-123/impl-plan.md`
* `docs/changes/ABC-123/review-checklist.md`
* `docs/changes/ABC-123/self-review.md`
* `docs/changes/ABC-123/test-plan.md`
* `docs/changes/ABC-123/test-results.md`
* `docs/changes/ABC-123/blackbox-testcases.md`
* `docs/changes/ABC-123/test-data.md`
* `docs/changes/ABC-123/report.md`

**Quy tắc vận hành khuyến nghị**

* Trong lúc thực hiện thay đổi: cập nhật cùng các file đó khi lặp lại (mài dũa qua review)
* Sau khi merge: về nguyên tắc là đóng băng (nếu phải sửa thì sửa trong ticket tiếp theo = thư mục tiếp theo)
* Nếu phát hiện “bài học” hoặc “điều cần biến thành quy tắc”, thì phản ánh vào Living Docs hoặc `.claude/rules/` (= kiểm kê trong Giai đoạn 9)

---

## 6-3. Các file có xu hướng được cập nhật/thêm ở mỗi thay đổi (sắp xếp rõ)

### Thêm mới (tích lũy) = Change Package

* `docs/changes/<TICKET>/spec-pack.md`
* `docs/changes/<TICKET>/impl-plan.md`
* `docs/changes/<TICKET>/review-checklist.md`
* `docs/changes/<TICKET>/self-review.md`
* `docs/changes/<TICKET>/test-plan.md`
* `docs/changes/<TICKET>/test-results.md`
* `docs/changes/<TICKET>/blackbox-testcases.md`
* `docs/changes/<TICKET>/test-data.md`
* `docs/changes/<TICKET>/report.md`

### Cập nhật (phát triển dần) = Living Docs

* `docs/architecture/*`
* `docs/standards/*`
* `.claude/CLAUDE.md`
* `.claude/rules/*.md`
* `.claude/settings.json` (permissions / deny, v.v.)

---

# 7. Các file dưới `.claude/` được tạo khi nào / như thế nào, và chứa gì? (Viết rõ)

Claude Code hỗ trợ **`./.claude/CLAUDE.md`** và **`./.claude/rules/*.md`** như project memory. ([Claude Code][5])
Permission được điều khiển qua file settings (bao gồm ưu tiên deny/ask/allow và Plan mode). ([Claude Code][2])

## 7-1. Khi nào tạo chúng?

* **Dựng bộ khung ở Giai đoạn 0** (guardrail trước)
* **Làm giàu ở Giai đoạn 2** (rút ra từ code hiện có)
* **Kiểm kê và cập nhật định kỳ ở Giai đoạn 9** (trưởng thành dần qua vận hành)

## 7-2. Bộ `.claude/` tối thiểu (người mới vẫn thắng được với bộ này)

```text
.claude/
  CLAUDE.md
  settings.json
  rules/
    00-safety.md
    10-style.md
    20-architecture.md
    30-security.md
    40-testing.md
```

## 7-3. Nên viết gì trong từng file? (Rất cụ thể)

### `.claude/CLAUDE.md` (Hiến pháp dự án: giữ ngắn)

* Tổng quan dự án (đây là hệ thống gì)
* Tech stack (FE/BE/DB)
* Các lệnh thông dụng (build/test/lint)
* “Làm sao để thắng trong dự án này” (thay đổi tối thiểu, compatibility, chính sách logging)
* Docs nằm ở đâu (ví dụ: deliverable nằm dưới `docs/changes/<TICKET>/`)

> Gợi ý: khoảng **10–60 dòng**.
> Chi tiết hãy đưa vào rules.

### `.claude/rules/*.md` (Quy tắc bắt buộc: chia nhỏ)

* **00-safety:** cấm tuyệt đối (secrets, destructive commands, truyền ra ngoài trái phép, v.v.)
* **10-style:** naming, exception, structure, formatting
* **20-architecture:** layers & hướng phụ thuộc, phân chia trách nhiệm
* **30-security:** input validation, authorization, không ghi PII vào log, v.v.
* **40-testing:** chính sách UT/IT/E2E, mocking policy

### `.claude/settings.json` (Permissions = guardrails)

* Quy tắc deny/ask/allow (deny có ưu tiên cao nhất)
* Các chế độ mặc định như Plan mode / acceptEdits
* Có thể xem bằng `/permissions`, được đánh giá theo thứ tự deny → ask → allow. ([Claude Code][2])

> Phép so sánh:
>
> * `CLAUDE.md` / rules = “luật nói miệng” (hãy tuân theo)
> * settings/permissions = “chìa khóa vật lý” (không thể mở ngay từ đầu)

---

# 8. Hệ thống hóa triệt để Everything Claude Code (ECC) (Giải thích theo kiểu thân thiện với người mới)

ECC là một bộ tổng hợp **agents/skills/commands/hooks/rules/MCP** nhằm “biến Claude Code thành thứ có thể dùng đúng cách.” ([GitHub][6])

Quick Start của ECC ghi rõ rằng cài nó dưới dạng plugin sẽ cho phép sử dụng **13 agents / 43 skills / 31 commands**. ([GitHub][6])
Mặt khác, nó cũng nói rõ rằng **rules không thể được phân phối qua plugin (do giới hạn upstream)**, nên bạn phải tự chép vào `.claude/rules`, v.v. ([GitHub][6])

Nó cũng nói rõ ECC yêu cầu Claude Code CLI v2.1.0+ và cảnh báo về hành vi auto-load hooks (v2.1+ sẽ tự load `hooks/hooks.json` từ plugin). ([GitHub][6])

---

# Từ đây là chủ đề chính: Giai đoạn 0–9 (Quy trình thực hành cực kỳ cụ thể cho người mới)

Dưới đây là một quy trình bao gồm đầy đủ các yêu cầu của bạn, với **inputs → công việc → deliverables → ví dụ prompt**.
(VS Code extension hỗ trợ Plan review, diff review và @ reference, khá thân thiện với người mới.) ([Claude Code][1])

---

## Giai đoạn 0: Tạo guardrail và “nơi lưu trữ” trước (giai đoạn chống tai nạn)

### Mục tiêu

* Claude Code hiểu nó **được phép chạm vào gì / không được phép chạm vào gì**
* Tạo bộ khung của `docs/` và `.claude/` để tránh bị lạc

### Công việc (bộ tối thiểu cho người mới)

1. Tạo `.claude/CLAUDE.md` (hiến pháp)
2. Tạo `.claude/settings.json` (deny/ask/allow, modes)
3. Tạo `.claude/rules/00-safety.md` (cấm tuyệt đối)

> Permission control (deny→ask→allow) và Plan mode đều được tài liệu chính thức mô tả rõ. ([Claude Code][2])

### Deliverables

* `.claude/CLAUDE.md`
* `.claude/settings.json`
* `.claude/rules/00-safety.md`

---

## Giai đoạn 1: Làm chắc đặc tả thành “dạng có thể triển khai” (Bước đầu tiên của SDD)

Câu hỏi ban đầu của bạn:

> Khi làm SDD lần đầu, bước đầu tiên có phải là đưa requirement definition/basic design/ticket spec cho Claude Code, rồi để nó sắp xếp và làm chắc đặc tả không?
> → **Đúng. Đó chính là bước đầu tiên.**

### Mục tiêu

* Dù nguồn tư liệu rải rác, hãy tạo ra một **Spec Pack cuối cùng mà bạn có thể tuyên bố là nguồn sự thật duy nhất**
* Xác định rõ **AC (Acceptance Criteria)** làm trục cho triển khai, kiểm thử và review
* Tách các mục chưa rõ thành Open Issues để thúc đẩy hỏi tiếp và tạo ticket

### Inputs

* Ticket description (background, objective, constraints)
* Requirement definition / basic design
* Giải thích hành vi hiện tại (As-Is)

### Deliverable (khuyến nghị): Spec Pack

`docs/changes/<TICKET>/spec-pack.md`

**Nội dung (template)**

1. Background / objective
2. Scope (in/out)
3. Glossary
4. As-Is / To-Be
5. Chi tiết đặc tả (screen/API/batch)
6. Yêu cầu dữ liệu (field, constraints)
7. Yêu cầu phi chức năng (performance/security/ops)
8. **Danh sách AC (bắt buộc)**
9. Open Issues (các điểm chưa chốt)
10. Risks

### Mẹo cho đặc tả ở dạng MS Office (nhắc lại + nhấn mạnh)

* **Phương pháp A: Office → Markdown** rồi đưa vào Spec Pack
* **Phương pháp B: Phân tích Office bằng ChatGPT → chuyển thành Spec Pack → đưa cho Claude Code** (đúng theo yêu cầu của bạn)

---

## Giai đoạn 2: Từ mã nguồn hiện có, tạo và thống nhất “kiến trúc / đặc tính / tiêu chuẩn triển khai / ghi chú”

### Mục tiêu

* Chia sẻ với cả Claude và con người “làm sao để thắng trong repo này”
* Căn chỉnh công việc về sau theo kiểu “triển khai phù hợp với dự án này”

### Công việc

1. Chọn các ví dụ tiêu biểu từ mã nguồn hiện có (rút ra ví dụ tốt)
2. Quan sát → chuyển thành rule → sắp xếp ngoại lệ
3. Tạo `.claude/rules/` và `docs/architecture/`

### Deliverables

* `.claude/rules/20-architecture.md`
* `.claude/rules/30-security.md`
* `.claude/rules/40-testing.md`
* `docs/architecture/overview.md` (Living)
* `docs/architecture/key-flows.md` (Living)

---

## Giai đoạn 3: Tạo và thống nhất chính sách triển khai, phạm vi ảnh hưởng và kế hoạch công việc (impl plan)

### Mục tiêu

* Ngăn việc “lao vào code ngay”
* Tránh sót phạm vi ảnh hưởng và phải làm lại

### Mẹo (nước đi thắng cho người mới)

Vì VS Code extension hỗ trợ Plan review, hãy tạo thói quen **review kế hoạch trước khi triển khai**. ([Claude Code][1])

### Deliverable

* `docs/changes/<TICKET>/impl-plan.md`

**Nội dung (ví dụ)**

* Chính sách triển khai (so sánh option nếu có)
* Phạm vi ảnh hưởng (files, DB, external interfaces, configs, logs)
* Các bước triển khai (chia nhỏ)
* Risks và rollback
* Bảng ánh xạ AC (AC-1 được thỏa ở đâu)

---

## Giai đoạn 4: Tạo góc nhìn review, checklist, và mẫu self-review

### Mục tiêu

* Biến review thành “một chuẩn”, chứ không chỉ là “ý kiến”
* Làm cho self-check của Claude trở thành một cuộc review thực sự

### Deliverables

* `docs/changes/<TICKET>/review-checklist.md`
* `docs/changes/<TICKET>/self-review.md` (sẽ điền sau)

**Checklist (ví dụ)**

* Có thỏa đặc tả/AC không (AC-1…)
* Security (input validation, authorization, secrets)
* Exception handling (null, timeout)
* Performance (N+1, I/O không cần thiết)
* Compatibility (API compatibility, migration)
* Logging & monitoring
* Tests (boundary, abnormal cases)
* Cập nhật doc (phản ánh vào Living Docs)

---

## Giai đoạn 5: Triển khai → Claude tự kiểm tra → Codex review → Human review → sửa (phản ánh đúng yêu cầu của bạn)

### Mục tiêu

* Để Claude triển khai, nhưng không để nó “chạy một mình”
* Nâng chất lượng bằng **self-check**, **một cặp mắt thứ hai (Codex)**, và **human review**

### 5-1. Triển khai (Claude Code)

Trong VS Code extension, các thay đổi đề xuất được hiển thị dưới dạng diff và có thể approve/reject. ([Claude Code][1])
Người mới nên **khóa auto-accept** trước.

### 5-2. Claude Self-Check (Điền `self-review.md`)

* Tự review theo `review-checklist.md`
* Nếu có thể, chạy lint/test/build
* Ghi “kết quả”, “điểm lo ngại”, và “các hạng mục chưa xử lý” vào `self-review.md`

### 5-3. Review bằng Codex (cặp mắt thứ hai)

Codex CLI là một coding agent chạy cục bộ, có thể đọc, thay đổi và chạy code trong các thư mục được chọn. ([OpenAI Developers][7])
Cookbook cũng giới thiệu ví dụ tự động hóa code review dựa trên CI (headless). ([OpenAI Developers][8])

**Mẫu vận hành an toàn cho người mới**

* Đưa cho Codex “diff” hoặc chỉ rõ target files cần review
* Cố định format đầu ra thành: “Finding / Severity / Location / Fix proposal”
* Xử lý các finding có severity cao trước (tránh sa vào cầu toàn)

### 5-4. Human Review

* Con người xử lý context (ý đồ sản phẩm, vận hành, khả năng mở rộng trong tương lai)
* Áp dụng “chuẩn team” cuối cùng

### 5-5. Sửa (gửi lại cho Claude Code)

* Ghi thêm finding và cách xử lý vào `self-review.md` (nguyên nhân và biện pháp)
* Sau khi sửa, nếu cần thì đóng bằng **self-check → Codex (nhẹ) → human xác nhận**

---

## Giai đoạn 6: Triển khai test code (FE UT / BE UT / API IT / Playwright E2E)

### Mục tiêu

* Chạy kiểm thử theo cùng một pattern: “plan → góc nhìn → triển khai → kết quả”
* Làm cho test xác minh đặc tả (liên kết với AC)

### Deliverables

* `docs/changes/<TICKET>/test-plan.md`
* `docs/changes/<TICKET>/test-results.md`

### Chia nhỏ loại test (tối thiểu)

* **FE UT:** component, form validation, state transitions
* **BE UT:** use case/service layer, boundary, exception
* **API IT:** xác minh endpoint bao gồm auth và DB
* **E2E:** user story (Playwright)

---

## Giai đoạn 7: Đặc tả unit + integration black-box test + test data (toàn diện)

### Mục tiêu

* Thiết lập việc nghiệm thu/đảm bảo chất lượng không phụ thuộc vào cách triển khai bên trong
* Ánh xạ AC ↔ test cases (lý tưởng)

### Deliverables

* `docs/changes/<TICKET>/blackbox-testcases.md`
* `docs/changes/<TICKET>/test-data.md`
* `docs/changes/<TICKET>/blackbox-review-checklist.md`

### Mẹo

* **Lấy AC làm heading, rồi treo test case xuống bên dưới**
* Bao gồm happy path + boundary + error case + permission + audit + điều kiện suy giảm hiệu năng
* Viết dữ liệu cùng với “điều kiện tiên quyết / input / expected result”

---

## Giai đoạn 8: Xuất báo cáo và đóng (phản ánh đúng yêu cầu của bạn)

### Mục tiêu

Để lại một “bản tóm tắt change package” mà người tiếp theo có thể hiểu ngay.

### Deliverable

* `docs/changes/<TICKET>/report.md`

**Template `report.md`**

1. Tóm tắt thay đổi (what/why)
2. Link tới Spec Pack (hoặc các điểm chính)
3. Chính sách triển khai (impl plan)
4. Phạm vi ảnh hưởng (changed files, DB, interfaces, configs)
5. Góc nhìn review và kết quả

   * Tóm tắt Claude self-check
   * Tóm tắt Codex review (finding và hành động)
   * Tóm tắt human review (finding và hành động)
6. Nội dung và kết quả test

   * FE UT / BE UT / API IT / E2E
   * Trạng thái hoàn thành black-box
7. Risks / rollback
8. Công việc còn lại (ticket tiếp theo)

---

## Giai đoạn 9: Bảo trì định kỳ (kiểm kê `.claude/`, `docs/architecture/`, `docs/standards/` và cập nhật khi cần) ※ thêm lần này

> Nội dung này khác với “Continuous Learning v2 (tự học)” trong ECC.
> Đây đơn giản là **bảo trì lấy con người làm trung tâm** để giữ mọi thứ khớp với thực tế.

### Mục tiêu

* Ngăn `.claude/` và Living Docs lệch khỏi thực tế và gây nhầm lẫn cho cả AI lẫn con người
* Chặn việc “lặp lại cùng một comment review” do rule/architecture cũ
* Giữ onboarding ổn định ngay cả khi có thành viên mới vào

### Thời điểm (khuyến nghị)

* **Cuối mỗi sprint** (như một phần của retro)
* Hoặc **mỗi tháng một lần**
* Trigger bổ sung:

  * Cùng một comment review lặp lại từ 3 lần trở lên
  * Có cập nhật lớn về dependency/library
  * Có thay đổi kiến trúc (DB migration, thay đổi phương thức auth, đổi nền tảng logging)

### Đối tượng kiểm kê và điểm cần xem

#### 1) `.claude/CLAUDE.md`

* Các lệnh build/test/lint còn đúng không?
* Cấu trúc thư mục chính có thay đổi không?
* “Cách thắng trong dự án này” có còn khớp với hiện thực không?
* Quy tắc vận hành docs (ví dụ: `docs/changes/<TICKET>/`) có đang được tuân thủ không?

#### 2) `.claude/rules/*.md`

* Rule có bị phình to quá không (rule obesity)?
* Có lỗ hổng nào không (comment review lặp lại = ứng viên để thành rule)?
* Ngoại lệ/ghi chú (“chỉ OK trong trường hợp này”) có được viết rõ không?
* Có còn tiêu chuẩn lỗi thời đang tồn tại không?

#### 3) `.claude/settings.json` (permissions)

* Các mục deny (như `.env`) và ask/allow có còn cập nhật không?
* Cách vận hành Plan mode / acceptEdits có khớp chính sách team không?
* Nó có trở thành đường tắt nguy hiểm không (nếu có thì phải siết lại)?
  (deny→ask→allow, Plan mode, v.v. đều có cấu trúc chính thức.) ([Claude Code][2])

#### 4) `docs/architecture/`

* Có còn khớp với “triển khai thực tế” không (đặc biệt là hướng phụ thuộc và trách nhiệm)?
* Các key flow (đăng nhập, billing, search, v.v.) đã được cập nhật chưa?
* Có cần thêm decision mới (tương đương ADR) không?

#### 5) `docs/standards/`

* Chính sách lint/formatter/test có còn khớp tình hình hiện tại không?
* Security standards (PII, audit logs, permissions) đã được cập nhật chưa?
* Có phản ánh thay đổi công cụ/cấu hình mới không (ví dụ: đổi Playwright config, thay test DB)?

### Deliverable bảo trì (khuyến nghị)

* Nếu bảo trì chủ yếu là “cập nhật file hiện có” thì cũng hoàn toàn ổn
* Nhưng để lại ghi nhận tối thiểu về điều đã đổi sẽ mạnh hơn; khuyến nghị một trong hai cách:

  1. Để lại lịch sử qua PR/commits (tự nhiên nhất)
  2. Tạo `docs/maintenance/log.md` và giữ ghi chú cập nhật hàng tháng (tùy chọn)

> Phép so sánh:
> Giai đoạn 9 là “kiểm tra nhà định kỳ”.
> Nếu bạn bỏ qua các vết nứt trên tường (rule drift), rồi sẽ thành dột nước (rework).

---

# 9. Chạy thử các giai đoạn bằng ví dụ cụ thể (mini case) (bản đầy đủ, bao gồm cả FE UT)

Ví dụ: Tính năng “thêm người dùng qua email mời” (FE + BE)

## Giai đoạn 1 (Spec Pack)

* Background: Admin muốn mời thành viên
* Ví dụ AC:

  * AC-1 Chỉ admin mới được mời
  * AC-2 Email đã tồn tại thì không được tạo lời mời (hoặc phải định nghĩa rule overwrite)
  * AC-3 Lời mời có thời hạn hết hiệu lực
  * AC-4 Token hết hạn sẽ bị từ chối
  * AC-5 Audit log ghi lại “ai đã mời ai” (đồng thời tuân thủ rule PII)

## Giai đoạn 2 (rules/architecture)

* Rules: format response API, error codes, không ghi log địa chỉ email, v.v.

## Giai đoạn 3 (impl plan)

* DB: thêm bảng `invites`
* API: tạo lời mời, chấp nhận lời mời
* FE: form mời, danh sách lời mời
* Impact: permissions, gửi email, audit logs

## Giai đoạn 4 (review checklist)

* Permissions (chỉ admin)
* Duplicate invites
* Ranh giới thời hạn hết hạn
* Audit logs
* Exceptions
* Performance (truy xuất danh sách)
* Góc nhìn test (boundary values)

## Giai đoạn 5 (Triển khai → Claude → Codex → Human → Fix)

* Triển khai bằng Claude (chia nhỏ)
* Điền self-review
* Dùng Codex để rà kỹ security, exceptions, impact bị sót
* Human review kiểm tra vận hành, khả năng mở rộng sau này, tính nhất quán

## Giai đoạn 6 (Tests: FE UT / BE UT / API IT / E2E)

* **FE UT**

  * Validation của form mời (trống, email sai, giới hạn)
  * State transition khi submit (loading, error)
  * Hành vi UI khi không có quyền (ẩn/disable, theo đặc tả)
* **BE UT**

  * Logic hết hạn (ranh giới: đúng thời điểm hết hạn, trước 1 giây, sau 1 giây)
  * Logic lời mời trùng
* **API IT**

  * Tạo lời mời → chấp nhận → tạo người dùng
  * Từ chối truy cập khi không có quyền
* **E2E (Playwright)**

  * Full flow: admin mời → link trong email → hoàn tất đăng ký

## Giai đoạn 7 (Black-box)

* Case theo từng AC
* Ranh giới hết hạn, quyền hạn, token bị sửa, trùng lặp, xác nhận audit log

## Giai đoạn 8 (report)

* Phạm vi ảnh hưởng, kết quả review, kết quả test, việc còn lại

## Giai đoạn 9 (Bảo trì định kỳ)

* Phản ánh bài học (ví dụ: pitfall trong logic hết hạn, chính sách logging) vào
  `.claude/rules/` hoặc `docs/standards/` để giảm “tai nạn lần sau”

---

# 10. Cuối cùng thì `docs/` sẽ trông như thế nào? (Viết rõ “ở đâu” và “tạo gì”)

## 10-1. Cấu trúc thư mục khuyến nghị (dạng cuối)

```text
.claude/
  CLAUDE.md                      # Phát triển qua Giai đoạn 0→2→9
  settings.json                  # Phát triển qua Giai đoạn 0→9 (permissions/deny)
  rules/                         # Phát triển qua Giai đoạn 0→2→9
    00-safety.md
    10-style.md
    20-architecture.md
    30-security.md
    40-testing.md

docs/
  architecture/                  # Living Docs (cập nhật)
    overview.md
    key-flows.md
  standards/                     # Living Docs (cập nhật)
    coding.md
    testing.md
    security.md

  changes/                       # Change packages (tích lũy)
    ABC-123/
      spec-pack.md               # Giai đoạn 1
      impl-plan.md               # Giai đoạn 3
      review-checklist.md        # Giai đoạn 4
      self-review.md             # Giai đoạn 5 (Claude điền)
      test-plan.md               # Giai đoạn 6
      test-results.md            # Giai đoạn 6
      blackbox-testcases.md      # Giai đoạn 7
      test-data.md               # Giai đoạn 7
      report.md                  # Giai đoạn 8

  maintenance/                   # (tùy chọn) nơi lưu log cho Giai đoạn 9
    log.md
```

## 10-2. Ánh xạ: “Bước nào tạo ra cái gì”

* Giai đoạn 0 → bộ khung `.claude/`, permissions, rule tối thiểu
* Giai đoạn 1 → `docs/changes/<TICKET>/spec-pack.md`
* Giai đoạn 2 → mở rộng `.claude/rules/*`, cập nhật `docs/architecture/*`
* Giai đoạn 3 → `impl-plan.md`
* Giai đoạn 4 → `review-checklist.md` / mẫu `self-review.md`
* Giai đoạn 5 → triển khai, điền `self-review.md`, phản ánh highlight từ Codex review
* Giai đoạn 6 → `test-plan.md` / `test-results.md`, triển khai tests
* Giai đoạn 7 → `blackbox-testcases.md` / `test-data.md`
* Giai đoạn 8 → `report.md`
* **Giai đoạn 9 → kiểm kê/cập nhật `.claude/*`, `docs/architecture/*`, `docs/standards/*` (và tùy chọn `docs/maintenance/log.md`)**

---

# 11. Các pattern thất bại (cảnh báo giúp người mới thắng: nhiều hơn nữa)

Thường không phải do “Claude Code dở” mà phần lớn vấn đề đến từ **thiết kế input (đặc tả/rule/plan)**.

## 11-1. Thất bại về đặc tả

1. Không có AC / AC mơ hồ → không thể biết Done là gì
2. Nhiều nguồn mâu thuẫn nhau (ticket vs design doc)
3. Không viết “out of scope” → phạm vi phình ra
4. Không có exception case → nổ trong production
5. Thuật ngữ không thống nhất → triển khai thành những thứ khác nhau
6. Yêu cầu phi chức năng (performance/security/ops) bị để sau → cháy ở giai đoạn cuối
7. Không có điều kiện compatibility → người dùng hiện tại bị ảnh hưởng
8. Không có acceptance data/prereqs → không tạo được test
9. Không có mô tả As-Is → làm vỡ hành vi sai chỗ

## 11-2. Thất bại trong cách đưa context cho Claude (tai nạn context)

10. Đưa nguyên bản Office và tưởng rằng nó đã đọc được
11. Bắt nó đọc quá nhiều file không liên quan → ô nhiễm ngữ cảnh
12. Tri thức ngầm kiểu “nhìn là biết” → không truyền đạt được
13. Không tuyên bố “file nào là nguồn sự thật duy nhất” → đặc tả bị lắc lư
14. Bắt đầu triển khai mà không review Plan → tai nạn thay đổi lớn
15. Đặc tả đã đổi giữa chừng nhưng Spec Pack không được cập nhật → mọi thứ lệch nhau

## 11-3. Thất bại trong thiết kế rule

16. Rule quá dài nên không ai theo (rule obesity)
17. Trộn rules và specs với nhau (luật giao thông và bản đồ trên cùng một tờ)
18. Không có điều cấm → rủi ro secrets/destructive operations
19. Không có / `.claude/settings.json` yếu → không có guardrail
20. Rule quá trừu tượng (lý thuyết chung chung) → không phải “etiquette của công trường này”

## 11-4. Thất bại từ triển khai đến review

21. Bật auto-accept ngay từ đầu → người mới dễ vỡ trận
22. Một commit quá lớn → không thể review
23. Bỏ qua self-review → human review thành địa ngục
24. Không có phân tích impact → vỡ chỗ không ngờ
25. Không có ghi chép “vì sao” → không thể bảo trì
26. Finding từ Codex review không được ghi lại → tai nạn cũ lặp lại

## 11-5. Thất bại về testing

27. UT chỉ là “copy cách triển khai” → không bảo vệ được gì
28. E2E quá nặng → CI chết
29. Black-box chỉ có happy path → dễ gặp tai nạn
30. Test data không tái lập được (không có điều kiện tiên quyết)
31. Không có FE UT → thủng boundary của UI (điểm rất quan trọng ở đây)
32. Không lưu kết quả test → bug lặp lại ở thay đổi sau

## 11-6. Thất bại trong vận hành docs

33. `docs/changes/` không gắn với ticket → không tìm được
34. Living Docs không được cập nhật → thành lời nói dối → mất giá trị
35. Rules không cập nhật → “etiquette cũ” còn sót lại → cả Claude lẫn con người đều bị lạc
36. Không bảo trì định kỳ (Giai đoạn 9) → âm thầm sụp đổ

---

# 12. MẸO (các mánh nhỏ giúp tăng tỷ lệ thắng khi đã quen)

1. Biến Plan mode thành thói quen (review kế hoạch trước khi triển khai) ([Claude Code][2])
2. Giữ thay đổi nhỏ (giảm chi phí hiểu diff)
3. Tập trung deliverables vào `docs/changes/<TICKET>/` (tránh lạc)
4. Bắt đầu `.claude/rules/` thật tối thiểu rồi mở rộng (kiểm kê ở Giai đoạn 9)
5. Luôn có deny (secret files, dangerous commands) ([Claude Code][2])
6. Tuyên bố “Spec Pack là sự thật” để tránh rối
7. Gắn tests với AC (tests dùng để xác minh đặc tả)

---

# 13. “Tùy chọn nâng cao” theo đúng nghĩa (Sau khi phân tích ECC, giải thích vì sao chúng là nâng cao)

Từ đây trở đi là những thứ rất mạnh nếu đưa vào, nhưng **chi phí thiết lập/bảo trì/học tập tăng mạnh**, nên được xếp là nâng cao.

README của ECC liệt kê các chủ đề như “Token optimization / Memory persistence / Continuous learning / Verification loops / Parallelization / Subagent orchestration.” ([GitHub][6])

---

## 13-1. Tùy chọn nâng cao A: Cưỡng chế rules bằng Hooks (Tự động hóa có quyền thực thi)

Claude Code hooks có thể tự động chạy tại những thời điểm vòng đời cụ thể (lệnh/LLM prompt, v.v.). ([Claude Code][4])

ECC giả định vận hành theo hướng hook-centric và ghi rõ rằng từ v2.1+ trở đi, `hooks/hooks.json` của plugin sẽ được auto-load. ([GitHub][6])

**Vì sao nó nâng cao**

* Cấu hình sai có thể chặn hẳn quá trình phát triển (bị block liên tục, v.v.)
* Khác biệt OS/shell khiến việc phân phối trong team khó hơn
* Nhưng nếu chạy tốt, nó trở thành “thiết bị an toàn” đảm bảo tuân thủ

---

## 13-2. Tùy chọn nâng cao B: Continuous Learning v2 (Tự động học)

ECC cho thấy hướng tích lũy “instincts” (đơn vị học nhỏ) rồi phát triển thành skills/commands/agents. ([GitHub][6])

**Vì sao nó nâng cao**

* Có thể học sai, nên cần review/governance
* Cần thiết kế vận hành như “export/import kết quả học và mức confidence” (khá nặng với người mới)

※ Nội dung này khác với bảo trì định kỳ Giai đoạn 9 được thêm ở đây.

---

## 13-3. Tùy chọn nâng cao C: Tối ưu token (quản lý model/settings/sub-agent)

ECC đặc biệt nhấn mạnh token optimization như một chủ đề chính. ([GitHub][6])
Nó cũng cảnh báo rằng bật quá nhiều MCP sẽ bóp nghẹt context và đề cập đến việc dùng `disabledMcpServers`. ([GitHub][6])

**Vì sao nó nâng cao**

* Chi phí và chất lượng trở thành một cặp đánh đổi
* Khó chuẩn hóa cấu hình trên toàn team (dễ phát sinh khác biệt cá nhân)

---

## 13-4. Tùy chọn nâng cao D: Verification Loops (vòng lặp đánh giá)

ECC liệt kê các chủ đề hệ thống hóa như “checkpoint vs continuous evals,” “grader types,” “pass@k.” ([GitHub][6])

**Vì sao nó nâng cao**

* Bạn phải tự thiết kế “pass” nghĩa là gì (quality gates)
* Nếu làm quá tay thì “công việc để đánh giá” sẽ phản tác dụng

---

## 13-5. Tùy chọn nâng cao E: Song song hóa (các session song song bằng Git worktrees, v.v.)

ECC liệt kê “parallelization,” “git worktrees,” “cascade method.” ([GitHub][6])

**Vì sao nó nâng cao**

* Conflict, lệch đặc tả, và chi phí tích hợp tăng lên
* Cần có điều phối và thiết kế vận hành

---

## 13-6. Tùy chọn nâng cao F: Điều phối subagent (phối hợp nhiều sub-agent)

ECC trực tiếp xử lý các vấn đề như “context problem” và “iterative retrieval pattern.” ([GitHub][6])

**Vì sao nó nâng cao**

* Cần thiết kế orchestration
* Nếu làm tốt, bạn có thể “thu thập đúng thông tin cần rồi triển khai,” nhưng việc thiết kế thì không dễ

---

## 13-7. Tùy chọn nâng cao G: AgentShield (kiểm toán bảo mật cho cấu hình Claude Code)

README của ECC ghi rõ AgentShield sẽ quét các rủi ro trong settings/hooks/MCP, v.v. ([GitHub][6])

**Vì sao nó nâng cao**

* Rất hữu ích, nhưng đòi hỏi kiến thức để cài đặt/vận hành/đọc kết quả
* Tuy vậy, nó rất mạnh để gia cố guardrail

---

# 14. “Bộ thực thi tối thiểu” để người mới thành công trước (bao gồm cả Giai đoạn 9)

Mục tiêu của bạn:

> “Trước tiên, hãy để Claude Code làm việc cho ra trò.”

Nếu ở thay đổi đầu tiên bạn chỉ giữ lại chừng này, tỷ lệ thành công sẽ tăng mạnh:

1. **Giai đoạn 0:** `.claude/` (CLAUDE.md + settings + minimal rules)
2. **Giai đoạn 1:** Tạo `spec-pack.md` và **chốt AC**
3. **Giai đoạn 3:** Tạo `impl-plan.md` trong Plan mode rồi review
4. **Giai đoạn 4:** Tạo và thống nhất `review-checklist.md`
5. **Giai đoạn 5:** Triển khai → self-review → Codex review → human review → sửa
6. **Giai đoạn 6:** Tối thiểu FE UT / BE UT / API IT / E2E
7. **Giai đoạn 8:** Đóng bằng `report.md` để thay đổi có thể giải thích được
8. **Giai đoạn 9:** Cuối sprint, dành 5–15 phút kiểm kê `.claude/` + Living Docs

---

# 15. Tham khảo: Các điểm chính thức nên biết để yên tâm hơn (Có bằng chứng)

* VS Code extension có nói rõ về “inline diffs,” “@ mentions,” “plan review,” “auto-accept,” v.v. ([Claude Code][1])
* Hệ thống phân cấp memory chính thức bao gồm `.claude/CLAUDE.md` và `.claude/rules/*.md` ([Claude Code][5])
* Permissions (deny→ask→allow), Plan mode, acceptEdits đều có cấu trúc chính thức ([Claude Code][2])
* Plugin có thể cung cấp skills/agents/hooks, và cấu trúc đã được chuẩn hóa chính thức ([Claude Code][3])
* ECC nói rõ cách cài plugin (`/plugin marketplace add`, v.v.) và rằng rules phải tự copy thủ công ([GitHub][6])
* ECC cũng cảnh báo về hành vi auto-load hooks (v2.1+), áp lực context do MCP, và `disabledMcpServers` ([GitHub][6])
* Codex CLI là coding agent cục bộ, và Cookbook có ví dụ code review trên CI ([OpenAI Developers][7])

---

[1]: https://code.claude.com/docs/en/vs-code "Use Claude Code in VS Code - Claude Code Docs"
[2]: https://code.claude.com/docs/en/permissions "Configure permissions - Claude Code Docs"
[3]: https://code.claude.com/docs/en/plugins-reference "Plugins reference - Claude Code Docs"
[4]: https://code.claude.com/docs/en/hooks?utm_source=chatgpt.com "Hooks reference - Claude Code Docs"
[5]: https://code.claude.com/docs/en/memory "Manage Claude's memory - Claude Code Docs"
[6]: https://github.com/affaan-m/everything-claude-code "GitHub - affaan-m/everything-claude-code: Complete Claude Code configuration collection - agents, skills, hooks, commands, rules, MCPs. Battle-tested configs from an Anthropic hackathon winner."
[7]: https://developers.openai.com/codex/cli?utm_source=chatgpt.com "Codex CLI - developers.openai.com"
[8]: https://developers.openai.com/cookbook/examples/codex/build_code_review_with_codex_sdk?utm_source=chatgpt.com "Build Code Review with the Codex SDK - developers.openai.com"
