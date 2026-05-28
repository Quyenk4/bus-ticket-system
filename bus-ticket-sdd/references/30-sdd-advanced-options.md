# 0. Trước tiên: Cách sử dụng bộ prompt này (dành cho người mới bắt đầu)

## 0-1. Những điều cơ bản khi thao tác ở phía VS Code (Claude Code)

* **Bắt đầu mọi giai đoạn ở “Plan mode”**
  → Claude sẽ xuất ra một kế hoạch (“nó sẽ làm gì”) và sẽ không chỉnh sửa file cho đến khi bạn phê duyệt. ([code.claude.com][1])
* Nếu kế hoạch ổn, **chuyển lại sang Normal mode và thực thi** (hoặc cho phép nó tiếp tục như hiện tại)
* Luôn xác nhận thay đổi bằng **diff (so sánh song song)** rồi phê duyệt. ([code.claude.com][1])
* Cung cấp các file bạn muốn nó tham chiếu bằng **@ mentions (có hỗ trợ phạm vi dòng)**. ([code.claude.com][1])

## 0-2. Quy tắc vàng về “Memory” của Claude Code (nếu không biết điều này, nó sẽ bị lệch dần)

* `.claude/CLAUDE.md` và `.claude/rules/*.md` sẽ được **tự động nạp như bộ nhớ của dự án**. ([code.claude.com][2])
* Chia nhỏ các rule dưới `.claude/rules/` sẽ dễ quản lý hơn (và cũng được tự động nạp). ([code.claude.com][2])
* Mặt khác, **nếu viết quá dài thì sẽ chẳng ai làm theo**, nên cách tốt nhất là giữ chúng ở dạng “ngắn + có lý do + có ví dụ”.

## 0-3. Hàng rào an toàn (`.claude/settings.json`) phải làm trước

* `.claude/settings.json` được **chia sẻ cho cả team**, còn `.claude/settings.local.json` là **cá nhân và tự động bị gitignore**. ([code.claude.com][3])
* Khuyến nghị chính thức là dùng `permissions.deny` để Claude không thể đọc `.env`/secrets và để cấm các lệnh nguy hiểm. ([code.claude.com][3])

---

# 1. “Biến” để thay thế (chỉ cần điền phần này trước khi copy-paste)

Thay toàn bộ `{{...}}` trong các prompt bên dưới.

* `{{TICKET}}`: ví dụ `ABC-123`
* `{{FEATURE_NAME}}`: ví dụ `Thêm người dùng qua email mời`
* `{{BRANCH_NAME}}`: ví dụ `feature/ABC-123-invite`
* `{{SCOPE_NOTE}}`: ví dụ `Lần này bao gồm Backend + Frontend + E2E`
* `{{TIMEBOX}}`: ví dụ `Giới hạn giai đoạn này tối đa 45 phút cho đến khi đạt được hình dạng “có thể đồng thuận”`

**Vị trí output cố định**

* Bằng chứng cho mỗi thay đổi: `docs/changes/{{TICKET}}/`
* Tài liệu sống: `docs/architecture/`, `docs/standards/`
* Rule vĩnh viễn của Claude: trong `.claude/`

---

# 2. “Các prompt chung / mạnh nhất” dùng ở mọi giai đoạn (rất quan trọng)

## 2-1. Chung: Prompt bắt đầu một giai đoạn (mỗi lần đều dán cái này trước)

> Chỉ cần dán cái này là đủ để buộc Claude đồng bộ “chúng ta đang ở đâu” và “sẽ tạo ra cái gì”.

```text
Bạn là trợ lý SDD cho repository này. Chúng ta sẽ làm việc với {{TICKET}} ({{FEATURE_NAME}}).

[Quy tắc tuyệt đối]
- Nguồn sự thật duy nhất cho đặc tả là docs/changes/{{TICKET}}/spec-pack.md.
- Tất cả deliverable theo từng thay đổi phải được tạo/cập nhật dưới docs/changes/{{TICKET}}/ (không rải file ở nơi khác).
- Các tài liệu dùng chung (living docs) phải được gom về docs/architecture/ và docs/standards/.
- Các rule vĩnh viễn phải nằm trong .claude/CLAUDE.md và .claude/rules/*.md.
- Cấm triển khai ngoài phạm vi hoặc tự thêm đặc tả dựa trên suy đoán. Hãy tách các điểm chưa rõ vào Open Issues.
- Cấm các lệnh phá hủy (rm -rf / git reset --hard, v.v.) cả trong đề xuất lẫn thực thi.

[Chế độ làm việc]
- Trước tiên, xuất ra "Plan" dưới dạng bullet-point. Kế hoạch phải bao gồm: "files to read", "files to create/update", và "checkpoints".
- Không chỉnh sửa file cho đến khi tôi phê duyệt (coi như đang ở Plan mode).
- Mọi output phải luôn bao gồm cả "file path" và "content" thành một cặp.

[Bắt buộc đọc làm ngữ cảnh (nếu thiếu, hãy tuyên bố cần Phase 0)]
@.claude/CLAUDE.md
@.claude/rules/00-safety.md
@docs/standards/
@docs/architecture/

[Giả định / ghi chú cho thay đổi này]
- Branch: {{BRANCH_NAME}}
- Scope: {{SCOPE_NOTE}}
- Timebox: {{TIMEBOX}}

Khi sẵn sàng, hãy làm theo “prompt Phase X” mà tôi sẽ dán tiếp theo.
```

### Giải thích (dành cho người mới bắt đầu)

* Đây giống như một **checklist trước khi cất cánh**.
  Nó giúp đồng bộ “điểm đến (TICKET)”, “kế hoạch bay (Plan)”, “hành động bị cấm (destructive commands)”, và “thiết bị dẫn đường (các file cần tham chiếu)”.
* Bằng cách biến `spec-pack.md` thành **nguồn sự thật duy nhất**, bạn sẽ không bị lạc vào câu hỏi “rốt cuộc spec nào mới đúng?”.

---

## 2-2. Chung: Prompt ngắn để phê duyệt kế hoạch và bắt đầu thực thi

```text
Tôi phê duyệt Plan. Hãy thực thi đúng như đã đề xuất.
- Giữ thay đổi nhỏ, và tóm tắt bạn đã thay đổi gì sau mỗi lần.
- Nếu spec-pack.md / rules / standards bị ảnh hưởng, hãy trình bày đề xuất cập nhật trước khi tiếp tục.
```

---

## 2-3. Chung: Prompt rollback / chỉ thị sửa lỗi (dùng sau khi review)

```text
Vui lòng chỉnh sửa dựa trên các phát hiện bên dưới.
- Trước tiên, hãy diễn giải lại ý định của phát hiện đó trong 1 dòng để xác nhận bạn đã hiểu, rồi bắt đầu.
- Liệt kê phạm vi ảnh hưởng (files / tests / specs) trước khi chỉnh sửa.
- Sau khi sửa xong, phản ánh các cập nhật để self-review.md và report.md (các phần liên quan) cũng được cập nhật.

[Findings]
(dán vào đây)
```

---

# 3. Giai đoạn 0: Dựng hàng rào an toàn và “nơi để đặt mọi thứ” (`.claude/` và `docs/`)

> Giai đoạn 0 giống như “đội mũ bảo hộ và căng dây khu vực cấm ở công trường”.
> Nếu thiếu phần này, các thao tác LLM về sau sẽ trở nên thiếu ổn định.

## Prompt giai đoạn 0 (cho Claude Code)

```text
[Phase 0: Xây nền móng SDD]

Mục đích:
- Thiết lập bộ khung vận hành của .claude/ và docs/ để các phase sau không bị lạc hướng
- Cấu hình quyền hạn để tránh lộ secrets và tránh thao tác nguy hiểm
- Chuẩn bị tối thiểu “hiến pháp (CLAUDE.md)” và “các rule phòng ngừa tai nạn (rules)”

Công việc:
1) Hiểu sơ bộ cấu trúc repo hiện tại (tham chiếu README, package.json/pyproject, Makefile, v.v. nếu có)
2) Tạo (hoặc tạo nếu còn thiếu) các file/thư mục sau:
   - .claude/CLAUDE.md (giữ ngắn gọn; ban đầu có thể dùng template)
   - .claude/settings.json (theo hướng deny; có dòng schema)
   - .claude/rules/00-safety.md (các điều cấm tuyệt đối + hành vi tối thiểu bắt buộc)
   - docs/architecture/ (tạo ngay cả khi đang trống)
   - docs/standards/ (tạo ngay cả khi đang trống)
   - docs/changes/ (tạo ngay cả khi đang trống)
   - docs/maintenance/ (tạo ngay cả khi đang trống)
3) Đặt các template cho những thay đổi về sau dưới “docs/standards/” (không bắt buộc nhưng khuyến nghị):
   - docs/standards/templates/spec-pack.template.md
   - docs/standards/templates/impl-plan.template.md
   - docs/standards/templates/review-checklist.template.md
   - docs/standards/templates/self-review.template.md
   - docs/standards/templates/test-plan.template.md
   - docs/standards/templates/report.template.md

Output (bắt buộc):
- Danh sách các file đã tạo/cập nhật
- Giải thích chính sách deny/ask/allow trong .claude/settings.json (vì sao chọn như vậy)
- Checklist đầu vào cần thiết để bàn giao sang phase tiếp theo (Phase 1)

Ràng buộc quan trọng:
- Không chỉnh sửa source code ứng dụng trong phase này (chỉ config/docs).
- deny phải bao gồm các file nhạy cảm như .env / secrets / credential / key / pem.
- Cấm các lệnh phá hủy (thậm chí không được đề xuất).

Trước tiên, hãy trình bày Plan (không chỉnh sửa file).
```

### Điểm chính và lưu ý (dành cho người mới bắt đầu)

* Tài liệu chính thức giải thích rằng `permissions.deny` trong `.claude/settings.json` có thể loại trừ các file nhạy cảm **ngay cả khỏi việc khám phá / kết quả tìm kiếm**. ([code.claude.com][3])
* `.claude/settings.local.json` là file cá nhân và tự động bị gitignore, nên API key cá nhân nên đặt ở đó. ([code.claude.com][3])
* `.claude/rules/*.md` được tự động nạp, nên hãy giữ các rule ở dạng “ngắn gọn và có thể thực thi”. ([code.claude.com][2])

### Điều kiện hoàn tất giai đoạn 0 (bắt buộc xác nhận)

* [ ] `.claude/settings.json` có đưa secrets vào deny
* [ ] `.claude/CLAUDE.md` đủ ngắn để có thể vận hành
* [ ] `docs/architecture/`, `docs/standards/`, `docs/changes/` tồn tại
* [ ] Có ghi rõ “deliverables được đặt dưới docs/changes/{{TICKET}}/”

---

# 4. Giai đoạn 1: Củng cố đặc tả thành dạng “có thể triển khai” (Spec Pack, bao gồm AC)

> Đây là phần cốt lõi của SDD.
> Nếu đặc tả mơ hồ, việc triển khai, kiểm thử và review đều sẽ bị lệch.

## Prompt giai đoạn 1 (cho Claude Code)

```text
[Phase 1: Tạo Spec Pack (đặc tả có thể triển khai)]

Input:
- Các nguồn đặc tả (nội dung ticket, yêu cầu, thiết kế cơ bản, đặc tả hiện có, biên bản họp, v.v.)
  * Nếu có tài liệu MS Office gốc, giả định rằng phần text trích xuất được đặt dưới docs/changes/{{TICKET}}/raw/

Cần làm gì:
1) Tạo docs/changes/{{TICKET}}/ (nếu chưa có)
2) Trước tiên tạo “danh sách nguồn đặc tả (Source of Truth)”:
   - docs/changes/{{TICKET}}/sources.md
   - Ghi rõ tài liệu nào có thẩm quyền và chúng xung đột với nhau ở đâu
3) Tạo phần thân của Spec Pack:
   - docs/changes/{{TICKET}}/spec-pack.md
   - Các mục bắt buộc: Background/Purpose, Scope (in/out), Glossary, As-Is/To-Be, Spec details, Non-functional requirements, AC (Acceptance Criteria), Examples, Open Issues, Risks
4) AC phải được đánh số (AC-1, AC-2, …) và được viết dưới dạng “phát biểu có thể kiểm thử”
5) Examples tối thiểu phải bao gồm:
   - Luồng bình thường (ít nhất 2)
   - Luồng lỗi (ít nhất 2)
   - Trường hợp biên (ít nhất 2)
6) Không triển khai các hạng mục chưa được chốt. Hãy tách chúng vào Open Issues và viết rõ chúng dưới dạng câu hỏi.

Yêu cầu bổ sung:
- Ở cuối Spec Pack, tạo một “traceability table”:
  - AC ↔ Screen/API/DB/Logs/Permissions/Test type (UT/IT/E2E/BB)
- Ở giai đoạn này, không ghi đè quá nhiều “ý tưởng triển khai” (hãy tập trung vào spec và AC)

Output:
- docs/changes/{{TICKET}}/sources.md
- docs/changes/{{TICKET}}/spec-pack.md
- Quyết định xem “chỉ với Spec Pack này có thể bắt đầu triển khai hay chưa” (Yes/No) và lý do
- Ưu tiên các Open Issues mà con người phải quyết định trước khi triển khai

Trước tiên, hãy trình bày Plan (không chỉnh sửa file).
Tôi sẽ cung cấp tài liệu tham chiếu qua @. Nếu chưa được cung cấp, hãy liệt kê chúng là “missing”.
```

### Điểm chính (dành cho người mới bắt đầu)

* AC (Acceptance Criteria) là “định nghĩa của Hoàn thành”. Nếu AC mơ hồ, bạn sẽ không thể kết thúc công việc (vì không thể nói là đã xong).
* Nếu có nhiều nguồn đặc tả, việc tạo `sources.md` trước sẽ ngăn các cuộc tranh luận vô tận kiểu “cuối cùng cái nào mới đúng?”.
* Dùng tham chiếu `@` của extension VS Code (kèm phạm vi dòng) cho phép bạn truyền chính xác chỉ những phần cần thiết. ([code.claude.com][1])

### Điều kiện hoàn tất giai đoạn 1

* [ ] `spec-pack.md` có AC được đánh số
* [ ] Ví dụ có đủ tối thiểu các trường hợp bình thường / lỗi / biên
* [ ] Open Issues được tách riêng (không triển khai khi còn mơ hồ)
* [ ] Có traceability table (AC → loại kiểm thử được liên kết)

---

# 5. Giai đoạn 2: Rút ra kiến trúc / quy ước / lưu ý từ code hiện có, rồi viết chúng vào `.claude/rules` và Living Docs

> Đây là bước “cài đặt quy tắc ứng xử của công trường” vào AI.
> Nếu có code sẵn, làm bước này sẽ giúp mọi thứ phía sau ổn định hơn rất nhiều.

## Prompt giai đoạn 2 (cho Claude Code)

```text
[Phase 2: Hiểu hiện trạng + chuyển nó thành quy ước (rules/architecture/standards)]

Mục đích:
- Rút ra “cách mọi thứ được làm ở đây” từ code hiện có để Claude không bị lệch hướng
- Thêm bằng chứng (chỗ nào trong repo thể hiện điều đó) để con người cũng có thể đồng thuận

Input (tôi sẽ cung cấp qua @):
- Code đại diện (ví dụ tốt): vài file FE/BE mỗi bên
- Cấu hình/CI: package.json, lint config, test config, pipeline
- Ví dụ test: các UT/IT/E2E tốt nếu có

Cần làm gì:
1) Tạo/cập nhật docs/architecture/overview.md (Living Doc)
   - Phân lớp, trách nhiệm, chiều phụ thuộc, các thành phần chính, luồng dữ liệu chính
2) Tạo/cập nhật docs/standards/ (Living Doc)
   - Tạo khung tối thiểu cho coding.md / testing.md / security.md
3) Tạo/cập nhật .claude/rules/ (các rule luôn bật cho Claude)
   - 00-safety (các điều cấm / tránh rủi ro)
   - 10-style (đặt tên, exceptions, cấu trúc, format)
   - 20-architecture (layers, dependencies, responsibilities)
   - 30-security (kiểm tra đầu vào, phân quyền, logs/PII)
   - 40-testing (chính sách UT/IT/E2E, đặt tên, mocking policy)
4) Rules phải có “Evidence” với đường dẫn file và phạm vi dòng được tham chiếu
5) Ưu tiên rule ở dạng “ngắn và dễ tuân theo”. Chi tiết thì đưa vào standards.

Output (bắt buộc):
- Danh sách các file đã cập nhật
- Tóm tắt các rule mới tạo/cập nhật (đã thêm gì)
- Danh sách bullet của “giả định/ràng buộc/lưu ý” cần cho Phase 3 (impl-plan)

Trước tiên, hãy trình bày Plan (không chỉnh sửa file).
```

### Điểm chính

* `.claude/rules/*.md` được tự động nạp, nên các rule sẽ lập tức trở thành hướng dẫn thường trực. ([code.claude.com][2])
* Viết rule theo cấu trúc “Quan sát (Evidence) → Rule → Ví dụ” sẽ giảm tranh cãi khi review (vì bạn có căn cứ).

### Điều kiện hoàn tất

* [ ] `docs/architecture/overview.md` tồn tại và phản ánh đúng thực tế
* [ ] `docs/standards/` có ít nhất 3 tài liệu (coding/testing/security)
* [ ] `.claude/rules/` có ít nhất 5 tài liệu (00/10/20/30/40)
* [ ] Rule có Evidence

---

# 6. Giai đoạn 3: Tạo kế hoạch triển khai (impl-plan) và phân tích ảnh hưởng

> Đây là “lịch thi công”.
> Nếu không căn chỉnh ở đây trước, bạn sẽ làm vỡ hệ thống vì bỏ sót phạm vi ảnh hưởng.

## Prompt giai đoạn 3 (cho Claude Code)

```text
[Phase 3: impl-plan (kế hoạch triển khai + phạm vi ảnh hưởng)]

Input:
@docs/changes/{{TICKET}}/spec-pack.md
@docs/architecture/overview.md
@docs/standards/
@.claude/rules/

Cần làm gì:
1) Xây dựng hướng triển khai dựa trên AC trong spec-pack.md (nếu có nhiều phương án thì so sánh)
2) Phân tích ảnh hưởng:
   - Liệt kê các files/modules/API/DB/config/logs/permissions có khả năng bị tác động
   - Trước tiên liệt kê “code hiện có cần đọc”, sau đó mới đọc chúng (không đọc mù quáng)
3) Tạo docs/changes/{{TICKET}}/impl-plan.md
   - Bắt buộc có: hướng tiếp cận, thay đổi, phạm vi ảnh hưởng, các bước triển khai (những lát cắt nhỏ), rủi ro, rollback, bước xác minh
4) Ở cuối impl-plan.md, tạo một “AC mapping table” (ví dụ AC-1 được đáp ứng ở đâu, v.v.)

Ràng buộc quan trọng:
- Không làm gì ngoài spec-pack. Nếu cần, hãy trả lại dưới dạng Open Issues.
- Giữ cho các bước theo nguyên tắc “mỗi bước = đủ nhỏ để review”.

Output:
- docs/changes/{{TICKET}}/impl-plan.md
- Checklist trước khi triển khai (nếu còn thiếu thông tin)

Trước tiên, hãy trình bày Plan (không chỉnh sửa file).
```

### Điều kiện hoàn tất

* [ ] `impl-plan.md` tồn tại và các bước đủ nhỏ
* [ ] Phạm vi ảnh hưởng đầy đủ (API/DB/config/logs/permissions/tests)
* [ ] Có AC mapping table
* [ ] Có mô tả rollback

---

# 7. Giai đoạn 4: Tạo các góc nhìn review (checklist) và mẫu self-review

> Đây là “phiếu kiểm định”.
> Có nó thì self-check của LLM và human review sẽ không bị lệch nhau.

## Prompt giai đoạn 4 (cho Claude Code)

```text
[Phase 4: Góc nhìn review (checklist) + mẫu self-review]

Input:
@docs/changes/{{TICKET}}/spec-pack.md
@docs/changes/{{TICKET}}/impl-plan.md
@docs/standards/
@.claude/rules/

Cần làm gì:
1) Tạo docs/changes/{{TICKET}}/review-checklist.md
   - Các mục: spec/AC, design/dependencies, security, performance, compatibility, logging/audit, error handling, tests, operations
   - Gán mức độ nghiêm trọng cho từng mục (Blocker/Major/Minor)
   - Thêm một AC mapping table (mục checklist nào xác nhận AC nào)
2) Tạo docs/changes/{{TICKET}}/self-review.md (template)
   - Claude sẽ điền file này sau khi triển khai; chuyển các mục thành checkbox
   - Thêm phần cho các lệnh đã chạy (lint/test) và kết quả
   - Thêm phần cho các rủi ro đã biết / chưa bao phủ / việc còn lại

Output:
- review-checklist.md
- self-review.md

Trước tiên, hãy trình bày Plan (không chỉnh sửa file).
```

### Điều kiện hoàn tất

* [ ] Checklist có security / performance / compatibility / logging
* [ ] Có AC mapping table
* [ ] self-review có thể điền được trong thực tế

---

# 8. Giai đoạn 5: Triển khai → Claude tự kiểm tra → Codex review → Human review → Sửa lỗi

Giai đoạn này được thiết kế để **luôn có Codex**, đúng như bạn yêu cầu.

---

## 8-1. Prompt giai đoạn 5 (Claude Code): Đi từ triển khai đến tự kiểm tra

```text
[Phase 5: Triển khai + Claude tự kiểm tra (Codex review là một prompt riêng)]

Input:
@docs/changes/{{TICKET}}/spec-pack.md
@docs/changes/{{TICKET}}/impl-plan.md
@docs/changes/{{TICKET}}/review-checklist.md
@docs/changes/{{TICKET}}/self-review.md
@.claude/rules/
@docs/standards/

Cần làm gì:
1) Triển khai bám chặt theo impl-plan.md (không nới phạm vi)
2) Giữ thay đổi nhỏ:
   - Với mỗi bước, báo ngắn gọn “đã thay đổi gì”, “ảnh hưởng”, và “xác minh tiếp theo”
3) Chạy lint/test nếu có thể (trước tiên xác định lệnh chuẩn của dự án)
4) Điền self-review.md theo review-checklist.md (bằng chứng: các lệnh đã chạy + kết quả)
5) Nếu phát hiện sự không khớp giữa spec-pack và phần triển khai:
   - Không tự ý sửa spec; hãy đề xuất cái nào nên là nguồn sự thật và dừng lại
   - Nếu cần, đề xuất chỉnh sửa spec-pack.md và chờ phê duyệt

Ràng buộc quan trọng:
- Không dùng lệnh phá hủy; không để lộ secrets vào logs/commits
- Không refactor lớn (chỉ thay đổi tối thiểu để đáp ứng AC)
- Khi hoàn tất, tóm tắt “tổng quan diff”, “trạng thái hoàn thành AC”, và “các việc còn lại”

Trước tiên, hãy trình bày Plan (không chỉnh sửa file).
```

### “Mẹo thắng nhanh cho người mới” khi triển khai

* **Review Plan trước khi triển khai** (Plan mode trong VS Code rất hữu ích). ([code.claude.com][1])
* Nếu diff trở nên quá lớn, bạn sẽ thua: hãy chia nhỏ bước hơn nữa.
* Nếu spec bị lung lay, dừng triển khai và quay lại spec-pack (đó chính là SDD).

---

## 8-2. Prompt giai đoạn 5 (Codex): Code review (cho CLI)

### Khởi động Codex (điều kiện tiên quyết)

Codex CLI có thể được cài qua npm và khởi chạy từ terminal. ([OpenAI][4])
(Nếu môi trường của bạn đã có sẵn thì không sao.)

---

### Prompt review cho Codex (dán nguyên văn)

> **Mục tiêu:** Dùng Codex như một “cặp mắt thứ hai” để ưu tiên phát hiện bug / regression / nguy cơ / lỗ hổng kiểm thử.

```text
Bạn là một senior code reviewer. Ưu tiên của bạn là phát hiện “bugs/regressions/security/performance/test gaps”.
Thay đổi này là {{TICKET}} ({{FEATURE_NAME}}).

[Quan trọng nhất: Quy tắc làm việc]
- Không chỉnh sửa file hoặc commit (chỉ review).
- Trước tiên hãy nắm phần tóm tắt diff rồi mới đọc chi tiết.
- Mỗi phát hiện phải bao gồm “evidence (file/line/diff)”.
- Nguồn sự thật duy nhất cho đặc tả là docs/changes/{{TICKET}}/spec-pack.md. Hãy đánh giá theo AC.

[Tài liệu tham chiếu (bắt buộc đọc)]
- docs/changes/{{TICKET}}/spec-pack.md
- docs/changes/{{TICKET}}/impl-plan.md
- docs/changes/{{TICKET}}/review-checklist.md
- docs/changes/{{TICKET}}/self-review.md
- .claude/rules/ (đặc biệt là security/testing)

[Điều tôi muốn]
1) Tóm tắt diff (trong 5 dòng)
2) Danh sách findings (kèm severity: Blocker/Major/Minor)
   - Correctness (logic/boundary/exception)
   - Regression risk (hành vi hiện có/compatibility)
   - Security (input validation/authorization/PII/logging)
   - Performance (N+1/unnecessary I/O/heavy processing)
   - Readability/maintainability (các vấn đề không thiết yếu nên để Minor)
   - Test gaps (FE UT / BE UT / IT / E2E)
3) Nếu có “AC chưa đạt” hoặc “spec mismatch”, hãy liệt kê rõ ràng
4) Đề xuất các test case bổ sung (cụ thể: cần xác minh điều gì và bằng cách nào)

[Định dạng output]
- Findings:
  - [Severity] Title
    - Evidence:
    - Impact:
    - Recommended fix:
- Kết thúc bằng “Overall verdict (Approve/Request changes)” và lý do (trong 3 dòng)
```

### Chạy Codex review trên GitHub (tùy chọn)

Nếu có GitHub integration, hướng dẫn chính thức cho thấy có cơ chế comment `@codex review` trên PR để kích hoạt review. ([OpenAI][5])
(Chỉ áp dụng khi vận hành / quyền trong tổ chức của bạn đã được thiết lập.)

---

# 9. Giai đoạn 6: Triển khai kiểm thử (FE UT / BE UT / API IT / Playwright E2E)

> Đây là “tự động hóa kiểm định”.
> Bạn càng có nhiều test, thay đổi tiếp theo sẽ càng dễ hơn.

## Prompt giai đoạn 6 (cho Claude Code)

```text
[Phase 6: Kế hoạch kiểm thử → triển khai test → ghi lại kết quả]

Input:
@docs/changes/{{TICKET}}/spec-pack.md
@docs/changes/{{TICKET}}/impl-plan.md
@docs/changes/{{TICKET}}/review-checklist.md
(tham chiếu diff triển khai khi cần)

Cần làm gì:
1) Tạo/cập nhật docs/changes/{{TICKET}}/test-plan.md
   - Với mỗi AC, nêu rõ nó được bao phủ bởi loại kiểm thử nào
   - Bắt buộc gồm FE UT / BE UT / API IT / E2E
   - Tuân theo quy ước kiểm thử hiện có của dự án (đặt tên/vị trí/mocking) dựa trên .claude/rules và docs/standards
2) Triển khai test:
   - FE UT: tập trung vào “các ranh giới UI dễ vỡ” (validation của form, chuyển trạng thái, hiển thị lỗi)
   - BE UT: giá trị biên, exceptions, permissions trong use cases/domain
   - API IT: endpoint bao gồm auth + DB
   - E2E (Playwright): các luồng người dùng chính (bình thường + lỗi đại diện)
3) Nếu có thể, chạy test và ghi kết quả vào docs/changes/{{TICKET}}/test-results.md:
   - Các lệnh đã chạy
   - Pass/fail
   - Nếu fail: nguyên nhân và cách giảm thiểu
4) Tự kiểm tra các góc nhìn về test theo review-checklist

Ràng buộc:
- Test không được chỉ là “chép lại cách triển khai”; hãy viết để bảo vệ AC và các điểm biên
- Giữ E2E flaky ở mức tối thiểu nhưng có giá trị cao (đường đi chính + lỗi quan trọng)

Trước tiên, hãy trình bày Plan (không chỉnh sửa file).
```

### Điều kiện hoàn tất

* [ ] test-plan liên kết AC ↔ loại kiểm thử
* [ ] Chắc chắn có FE UT (điểm nhấn của bạn)
* [ ] test-results ghi lại lệnh đã chạy và kết quả

---

# 10. Giai đoạn 7: Tạo đặc tả Black-Box Test (Unit + Integration) và dữ liệu test

> Đây là “nghiệm thu của khách hàng (đúng như đã cam kết)”.
> Chứng minh hệ thống đáp ứng spec mà không dựa vào chi tiết triển khai bên trong.

## Prompt giai đoạn 7 (cho Claude Code)

```text
[Phase 7: Đặc tả black-box test + dữ liệu test]

Input:
@docs/changes/{{TICKET}}/spec-pack.md
@docs/changes/{{TICKET}}/test-plan.md (nếu có)
@docs/standards/testing.md (nếu có)

Cần làm gì:
1) Tạo docs/changes/{{TICKET}}/blackbox-testcases.md
   - Tạo section theo từng AC
   - Với mỗi AC, bao gồm:
     - Trường hợp bình thường (nhiều trường hợp)
     - Trường hợp lỗi (nhiều trường hợp)
     - Trường hợp biên (nhiều trường hợp)
     - Góc nhìn permission/audit/log/ops (nếu áp dụng)
2) Tạo docs/changes/{{TICKET}}/test-data.md
   - Dữ liệu tiền đề (masters/users/permissions/config)
   - Dữ liệu đầu vào (requests/UI inputs)
   - Kết quả mong đợi (response/UI/DB/logs)
3) Tạo docs/changes/{{TICKET}}/blackbox-review-checklist.md
   - Checklist cho các góc nhìn dễ bị bỏ sót (boundary/permission/compatibility/exceptions/performance degradation)
4) Traceability:
   - Ở cuối, tạo mapping table: AC ↔ black-box test cases

Ràng buộc:
- Không giả định chi tiết triển khai (black-box)
- Không nhắm tới độ phủ vô hạn; hãy chia giai đoạn theo mức ưu tiên (P0/P1/P2)

Trước tiên, hãy trình bày Plan (không chỉnh sửa file).
```

---

# 11. Giai đoạn 8: Báo cáo (tóm tắt thay đổi / phạm vi ảnh hưởng / kết quả review / kết quả test)

> Đây là “báo cáo hoàn công”.
> Hãy làm sao để người tiếp theo hiểu được trong thời gian ngắn nhất.

## Prompt giai đoạn 8 (cho Claude Code)

```text
[Phase 8: Tạo report.md (tóm tắt cuối cùng của gói thay đổi)]

Input (bắt buộc đọc):
@docs/changes/{{TICKET}}/spec-pack.md
@docs/changes/{{TICKET}}/impl-plan.md
@docs/changes/{{TICKET}}/review-checklist.md
@docs/changes/{{TICKET}}/self-review.md
@docs/changes/{{TICKET}}/test-plan.md
@docs/changes/{{TICKET}}/test-results.md
@docs/changes/{{TICKET}}/blackbox-testcases.md
@docs/changes/{{TICKET}}/test-data.md
(Chỉ cần những gì đang tồn tại. Nếu thiếu, hãy ghi là “missing”.)

Cần làm gì:
- Tạo docs/changes/{{TICKET}}/report.md
- Nội dung:
  1) Tóm tắt thay đổi (có thể hiểu trong 1 trang)
  2) Phạm vi ảnh hưởng (files/DB/API/config/logs/permissions)
  3) Kết quả review (Claude self-check, Codex findings, human findings và hành động)
  4) Kết quả test (FE UT / BE UT / IT / E2E / Black-box)
  5) Việc còn lại và các bước tiếp theo
  6) Quy trình rollback (nếu cần)

Yêu cầu chất lượng:
- Không chỉ là một “danh sách link”. Chỉ riêng phần thân cũng phải truyền tải được bức tranh tổng quan.
- Nhưng vẫn phải bao gồm tham chiếu (paths) tới từng deliverable làm bằng chứng.

Trước tiên, hãy trình bày Plan (không chỉnh sửa file).
```

---

# 12. Giai đoạn 9: Kiểm tra định kỳ (kiểm kê và cập nhật `.claude/`, `docs/architecture/`, `docs/standards/`)

> Phần này tách biệt với “Continuous Learning v2 (tự động học)”.
> Đây là **bảo trì do con người chủ động dẫn dắt** (đúng theo yêu cầu của bạn).
> Cách gọi nội bộ là: “kiểm tra định kỳ”. Làm càng đều thì càng ít tai nạn.

## Prompt giai đoạn 9 (cho Claude Code)

```text
[Phase 9: Kiểm tra định kỳ (kiểm kê rules/architecture/standards)]

Mục đích:
- Đảm bảo .claude/ và Living Docs (docs/architecture, docs/standards) không bị lệch khỏi thực tế, và cập nhật nếu cần
- Biến các findings lặp đi lặp lại trong review thành rules để giảm tai nạn về sau

Đối tượng kiểm tra (bắt buộc đọc):
@.claude/CLAUDE.md
@.claude/rules/
@docs/architecture/
@docs/standards/
@docs/changes/ (đọc một vài report.md gần đây nếu có)

Cần làm gì:
1) Liệt kê các mục “đã lỗi thời / mâu thuẫn / còn thiếu” (kèm bằng chứng)
2) Đề xuất cập nhật:
   - Những file nào cần thay đổi và thay đổi như thế nào
   - Vì sao (thay đổi gần đây hoặc findings review lặp lại)
3) Sau khi được phê duyệt, áp dụng cập nhật theo các bước nhỏ
4) Tùy chọn: ghi bổ sung kết quả kiểm tra và thay đổi vào docs/maintenance/log.md

Ràng buộc:
- Tránh rule obesity: không thêm các rule quá chi li không cần thiết
- Giữ rules ngắn, chi tiết ở standards, còn architecture là bản đồ của trạng thái hiện tại

Trước tiên, hãy trình bày Plan (không chỉnh sửa file).
```

---

# 13. “Công thức thành công” cho tới lúc này, gói gọn trong một câu (ẩn dụ cho người mới)

* **spec-pack.md**: công thức nấu ăn (nguyên liệu, các bước, và tiêu chí hoàn thành = AC)
* **impl-plan.md**: sổ tay thao tác (cắt gì trước, đun gì sau, khi nào nếm thử)
* **review-checklist.md**: phiếu kiểm định (không cháy, không nhạt gia vị)
* **tests**: nếm thử tự động (cùng một tiêu chí mỗi lần)
* **report.md**: hướng dẫn trình bày món ăn (bạn đã làm gì và làm như thế nào)
* **phase9**: kiểm tra nhà bếp (dao có sứt không? rule có còn khớp thực tế không?)

---

# 14. Bổ sung: Mẹo dùng Codex như một “reviewer” mạnh mẽ (dành cho người mới)

* Codex chính thức được định vị cho các use case “review” (review, hiểu thay đổi, đưa phản hồi). ([OpenAI][6])
* Nếu có GitHub integration, bạn có thể chạy review cho PR bằng `@codex review`. ([OpenAI][5])
* Với CLI, cài qua npm rồi chạy `codex`. ([OpenAI][4])
* Khi review, tốt hơn là để nó xuất **Findings trước** (kèm mức độ nghiêm trọng), thay vì chỉ tóm tắt.
  → Tài liệu hướng dẫn prompt cho Codex cũng khuyến nghị ưu tiên liệt kê vấn đề trong review. ([OpenAI][7])

---

## Cuối cùng: Việc bạn nên làm tiếp theo (đường đi nhanh nhất)

1. Mở Claude Code trong VS Code
2. Chạy Giai đoạn 0 ở Plan mode
3. Sau đó chạy lần lượt các giai đoạn 1–8 theo từng ticket theo cùng cách đó
4. Cuối sprint, chạy Giai đoạn 9 (kiểm kê)

---

[1]: https://code.claude.com/docs/en/vs-code "https://code.claude.com/docs/en/vs-code"
[2]: https://code.claude.com/docs/en/memory "https://code.claude.com/docs/en/memory"
[3]: https://code.claude.com/docs/en/settings "https://code.claude.com/docs/en/settings"
[4]: https://developers.openai.com/codex/cli "https://developers.openai.com/codex/cli"
[5]: https://developers.openai.com/codex/integrations/github "https://developers.openai.com/codex/integrations/github"
[6]: https://developers.openai.com/codex/app/review "https://developers.openai.com/codex/app/review"
[7]: https://developers.openai.com/cookbook/examples/gpt-5/codex_prompting_guide "https://developers.openai.com/cookbook/examples/gpt-5/codex_prompting_guide"
