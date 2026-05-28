## 13. “Tùy chọn nâng cao theo đúng nghĩa” là gì

### 13-0. Định nghĩa trước: Vì sao đây là “nâng cao”? (Tiêu chí ECC)

Các tùy chọn nâng cao của ECC không chỉ là vài mẹo nhỏ (handy tricks). Thay vào đó, chúng đi theo hướng **hệ thống hóa quy trình làm việc và đảm bảo chất lượng**, chẳng hạn như:

* **Cơ chế làm tăng xác suất AI “lúc nào cũng làm đúng”** (đánh giá, xác minh, tự động hóa)
* **Cơ chế cho phép AI “chạy đường dài”** (duy trì bộ nhớ, thiết kế ngữ cảnh)
* **Cơ chế biến AI thành một “tổ chức phân công lao động”** (sub-agent / orchestration)
* **Cơ chế “song song hóa AI để tăng thông lượng”** (fork / worktree / cascade)
* **Cơ chế “đóng gói vận hành AI thành sản phẩm”** (continuous learning v2, Skill Creator, cộng tác đa mô hình)

Đó là lý do chúng được gọi là “nâng cao”. ([GitHub][2])

> **Phép so sánh:**
>
> * Tips = “cách chỉnh lửa” khi nấu ăn
> * Tùy chọn nâng cao = đưa **nhiệt kế, đồng hồ bấm giờ, kiểm tra vệ sinh, dây chuyền phân công, ghi chú bàn giao và bước kiểm định** vào bếp để *ai cũng có thể tạo ra cùng một chất lượng*

---

## 13-1. Tùy chọn nâng cao A: Duy trì bộ nhớ (Bàn giao qua các phiên)

### Nó làm gì?

Các phiên Claude Code có thể bị mất hoặc mỏng ngữ cảnh khi `/compact` xảy ra hoặc khi cuộc trò chuyện kết thúc. ECC xử lý điều này bằng cách dùng các hook như **SessionStart / PreCompact / SessionEnd** để lưu trạng thái và nạp lại ở phiên tiếp theo. ([GitHub][3])

* `SessionStart`: Khi bắt đầu một phiên mới, tải bản tóm tắt trước đó và các phiên khả dụng (in ra stdout). ([GitHub][4])
* `PreCompact`: Ngay trước khi compact, lưu lại log/ghi chú như “đã xảy ra compaction.” ([GitHub][5])
* `SessionEnd`: Khi kết thúc phiên, trích xuất các bản tóm tắt có ý nghĩa từ transcript và lưu lại. ([GitHub][6])

### Vì sao nó là nâng cao?

* Cần có tư duy coi “một cuộc trò chuyện” như “trạng thái dự án” (vận hành AI không phải như bạn chat, mà như một phần của quy trình phát triển).
* Hook chạy tự động, nên nếu nó hỏng thì sẽ hỏng **mọi lần** (đòn bẩy rất lớn, bán kính ảnh hưởng rất lớn). ([Claude Code][7])

### Nó giúp ở đâu trong SDD?

* Giai đoạn 1–8: Dù công việc kéo dài, bạn vẫn có thể bàn giao “chính sách thiết kế, quyết định, và TODO còn dang dở.”
* Giai đoạn 9 (bảo trì định kỳ): **việc học và vận hành tích lũy dần**, và kết hợp tốt với continuous learning v2 (mô tả sau). ([GitHub][8])

### “Cách đưa vào” cho người mới

Ngay từ ngày đầu mà bật toàn tự động là khá rủi ro. Một lộ trình an toàn hơn là triển khai theo từng bước:

1. “Chỉ lưu”
2. “Lưu + hiển thị bản tóm tắt đề xuất”
3. “Tự động tải”

---

## 13-2. Tùy chọn nâng cao B: Chèn system prompt động (Vào số bằng cách chuyển mode)

### Nó làm gì?

ECC giữ các “mode context” trong `contexts/` (ví dụ: **dev / review / research**) và chuyển hành vi tùy theo tình huống sử dụng. ([GitHub][9])

* `dev.md`: ưu tiên triển khai; chạy test; ưu tiên tiến lên phía trước ([GitHub][9])
* `review.md`: ưu tiên chất lượng/bảo mật/khả năng bảo trì; sắp xếp theo mức độ nghiêm trọng ([GitHub][10])
* `research.md`: ưu tiên điều tra; giả thuyết → xác minh → tóm tắt ([GitHub][11])

### Vì sao nó là nâng cao?

* Đây là thiết kế một hệ thống mà **cùng một Claude** được gán **những “tính cách” khác nhau (bộ quy tắc khác nhau)** tùy tình huống.
* Nếu chọn sai mode, hành vi sẽ lệch, ví dụ:

  * Nó bắt đầu triển khai khi đáng lẽ phải điều tra
  * Nó biến thành “review persona” trong lúc triển khai và không còn tiến triển

> **Phép so sánh:**
>
> * research = đội thám hiểm (vẽ bản đồ)
> * dev = đội công binh (xây cầu)
> * review = thanh tra (chặn hàng lỗi)
>   Cùng một người, đổi mũ → đổi vai trò.

### Vị trí trong SDD

* Giai đoạn 1–3: research
* Giai đoạn 5–6: dev
* Giai đoạn 5 (review) và Giai đoạn 8 (report): review
  (Điều này cũng hỗ trợ rất mạnh cho thiết kế “Implementation → self-check → Codex review → human review” của bạn.)

---

## 13-3. Tùy chọn nâng cao C: Tối ưu token (Thiết kế chi phí / tốc độ / tỷ lệ thành công)

### Nó làm gì?

ECC xem “token = nhiên liệu”. Nếu lãng phí nhiên liệu:

* Bạn hụt hơi giữa chừng (thiếu ngữ cảnh)
* Bạn chậm lại (phản hồi chậm/dài dòng)
* Bạn có ít lượt thử hơn (chất lượng giảm)

ECC đưa ra các đòn bẩy cụ thể, ví dụ:

* **Chọn mô hình** (mặc định Sonnet; chỉ dùng Opus khi cần; sub-agent dùng Haiku) ([GitHub][1])
* Điều chỉnh **giới hạn thinking token** (`MAX_THINKING_TOKENS`) và **ngưỡng auto-compact** (`CLAUDE_AUTOCOMPACT_PCT_OVERRIDE`) ([GitHub][1])
* **Strategic compaction**: khuyến nghị `/compact` ở các ranh giới logic trước khi auto-compaction ở mức 95% ([GitHub][1])
* **Không bật quá nhiều MCP** (chỉ riêng phần mô tả tool đã tiêu tốn ngữ cảnh) ([GitHub][1])

README của ECC có các cảnh báo khá mạnh, chẳng hạn:

* Bật toàn bộ MCP có thể làm ngữ cảnh 200k giảm xuống còn khoảng 70k
* Khuyến nghị: dưới 10 MCP / dưới 80 tools
  ([GitHub][1])

### Điểm “thực sự nâng cao” (triết lý của ECC)

* **Đánh đổi MCP vs CLI**: MCP tiện nhưng có chi phí thường trực. ECC hệ thống hóa các trường hợp bọc CLI bằng Skills sẽ tiết kiệm token hơn. ([DeepWiki][12])
* Chọn các công cụ tối ưu cho hiệu quả đầu ra của LLM, như “mgrep thay vì grep”, để giảm trùng lặp và kích thước đầu ra (tiết kiệm “nhiên liệu” hơn khi tìm kiếm). ([DeepWiki][12])

### Vì sao nó là nâng cao?

Bởi vì đây không chỉ là “chỉnh prompt” mà là **thiết kế cấu trúc chi phí của việc vận hành AI**. Làm tốt việc này sẽ tăng xác suất cùng một công việc SDD có thể “chạy hết marathon.”

---

## 13-4. Tùy chọn nâng cao D: Tự động hóa Hook (“Autopilot có lan can bảo vệ”)

### Nó làm gì?

Claude Code Hooks có thể tự động chạy lệnh/quy trình ở những thời điểm cụ thể (tài liệu chính thức mô tả là “tự động thực thi theo vòng đời”). ([Claude Code][7])

Nhìn vào `hooks.json` của ECC, có các ví dụ như:

* **Chặn thao tác nguy hiểm/không cần thiết** (ví dụ: chặn việc tạo `.md` vô ích) ([GitHub][3])
* **Tự động format / typecheck** sau khi chỉnh sửa ([GitHub][3])
* **Cảnh báo `console.log`** (phát hiện sau Stop hoặc Edit) ([GitHub][3])
* **Gợi ý `/compact`** bằng cách đếm hành động Edit/Write và nhắc sau khi vượt ngưỡng ([GitHub][3])

ECC còn chuẩn hóa hook/script bằng Node.js để hành vi nhất quán đa nền tảng. ([GitHub][1])

### Vì sao nó là nâng cao?

* **Tự động chạy = đòn bẩy lớn, nhưng cấu hình sai thì hậu quả lớn** (nó có thể chặn công việc mọi lần, hoặc hỏng mọi lần)
* Hooks/MCP cũng cần thiết kế có ý thức về rủi ro (prompt injection, v.v.); tài liệu MCP chính thức cũng cảnh báo về việc dùng bên thứ ba và nội dung không đáng tin. ([Claude Code][13])

> **Phép so sánh:**
> Hook là “cửa tự động.” Tiện, nhưng nếu cấu hình sai:
>
> * Người không được phép có thể vào (sự cố bảo mật)
> * Không ai vào được (sự cố vận hành)

---

## 13-5. Tùy chọn nâng cao E: Vòng lặp xác minh (Verify) + đánh giá (Eval) = “Hệ thống QA cho phát triển bằng AI”

### 13-5-1. Vòng lặp xác minh

`verification-loop` của ECC định nghĩa rõ luồng như:
build → typecheck → lint → test → security → diff review
([GitHub][14])

**Vì sao nó là nâng cao?**

* Nó không chỉ tạo ra “góc nhìn review” mà biến chúng thành **quy trình xác minh có thể chạy được**.
* Trong thiết kế SDD Phase 5/6 của bạn, nó có thể chuẩn hóa phần “self-check” trước khi chuyển sang Codex/humans.

### 13-5-2. Eval Harness (Đánh giá: EDD = Eval-Driven Development)

`eval-harness` của ECC xem đánh giá như “unit test cho phát triển bằng AI”, và đề xuất khuôn khổ như:

* Định nghĩa điều kiện thành công từ trước
* Chạy liên tục
* Dùng các chỉ số như `pass@k` để quan sát độ tin cậy
  ([GitHub][15])

Anthropic cũng công bố hướng dẫn nhấn mạnh rằng agent linh hoạt và mạnh mẽ nhưng khó đánh giá, nên **thiết kế đánh giá tốt** là rất quan trọng. ([Anthropic][16])

**Vì sao nó là nâng cao?**

* Nó thiết kế **hệ thống phán định pass/fail** cho kết quả của AI, thậm chí còn nằm “thượng nguồn” so với code test.
* Với team, điều này chuyển việc dùng AI từ “tay nghề cá nhân” thành “vận hành có thể tái lập.”

---

## 13-6. Tùy chọn nâng cao F: Sub-agent / Orchestration (Biến nó thành một “đội phát triển” bằng phân công lao động)

### Nó làm gì?

Claude Code có khái niệm “sub-agent”, cho phép dùng các agent chuyên biệt với ngữ cảnh riêng và quyền dùng tool riêng (tài liệu chính thức mô tả là “dedicated context / dedicated tool permissions”). ([Claude Code][17])

ECC đẩy xa hơn với các ý tưởng thiết kế như:

* agent-first (agent chính không ôm hết; hãy giao cho specialist) ([DeepWiki][18])
* tool sandbox (ví dụ: quyền chỉ đọc vs quyền ghi bị giới hạn) ([DeepWiki][18])
* orchestrate (biến quy trình thành chuỗi công việc) ([GitHub][19])

### Iterative Retrieval (Giải bài toán “ngữ cảnh”)

Phần khó của vận hành sub-agent là “truyền gì sang” không thể quyết hết ngay từ đầu. ECC chính thức hóa cách giải bằng **Iterative Retrieval (thu hẹp theo từng đợt, tối đa 3 vòng)**. ([GitHub][20])

**Vì sao nó là nâng cao?**

* Nó gần giống thiết kế RAG/search — tức là **thiết kế cách cung cấp thông tin**.
* Nếu làm tốt, bạn có thể vận hành mà không bị lạc ngay cả trong repository lớn.

> **Phép so sánh:**
> Sub-agent giống như “giao cho một bạn junior đi tìm hiểu.”
> Nếu bạn ném toàn bộ tài liệu cho họ, họ sẽ quá tải.
> Vì vậy phải chuyển thông tin theo từng đợt: “đợt đầu: ứng viên,” “đợt hai: đào sâu các hit” — cách cấp phát theo tầng đó chính là Iterative Retrieval.

---

## 13-7. Tùy chọn nâng cao G: Song song hóa (Fork / Worktree / Cascade…) = “Cơ chế rút ngắn lead time”

ECC ghi rõ song song hóa là một chủ đề nâng cao. ([GitHub][2])

### Nó làm gì?

* **Mẫu /fork**: tách từ cùng một ngữ cảnh và chạy điều tra với triển khai song song ([DeepWiki][21])
* **git worktree**: tách một repository thành các thư mục làm việc riêng để tránh va chạm ([DeepWiki][21])
* **cascade method**: quản lý từ 3+ instance theo không gian (mới ở bên phải, xử lý từ bên trái; giới hạn là 3–4) ([DeepWiki][21])
* **two-instance kickoff**: ngay từ đầu chia thành hai vai (scaffold vs research) ([DeepWiki][21])

### Vì sao nó là nâng cao?

Nếu song song hóa thành công thì cực nhanh. Nếu thất bại, bạn sẽ gặp:

* conflict
* điều tra trùng lặp
* sụp đổ trong quản lý trạng thái

ECC cũng hệ thống hóa các anti-pattern kiểu “khi nào không nên song song hóa.” ([DeepWiki][21])

---

## 13-8. Tùy chọn nâng cao H: Continuous Learning v2 (Instinct) = “Vận hành để AI trưởng thành”

### Nó làm gì?

continuous-learning-v2 của ECC quan sát cuộc trò chuyện, tạo ra các đơn vị học tập nguyên tử gọi là **instinct**, tích lũy chúng với điểm tin cậy, và cuối cùng phát triển chúng thành skill/command/agent. ([GitHub][8])

Các điểm chính:

* Quan sát không dùng Stop hook mà dùng **PreToolUse/PostToolUse** (đáng tin cậy hơn). ([GitHub][8])
* Phân tích không do agent chính thực hiện mà do **background (Haiku)**. ([GitHub][8])
* Đơn vị học không phải là “một skill khổng lồ” mà là “một instinct nhỏ.” ([GitHub][8])
* Dùng trọng số độ tin cậy (ví dụ: 0.3–0.9). ([GitHub][8])

### Vì sao nó là nâng cao?

* Đây không phải là “làm cho một việc thành công”, mà là đầu tư để **tăng xác suất thành công ở lần sau và các lần tiếp theo**.
* Học sai có thể đóng cứng thành “thói quen xấu”, nên cần review/governance.

> **Phép so sánh:**
> Continuous learning giống như OJT cho một bạn junior.
> Junior cũng có thể học sai.
> Vì thế mới cần “nhật ký học tập,” “đánh giá (confidence),” và “review định kỳ (Phase 9).”

---

## 13-9. Tùy chọn nâng cao I: Skill Creator + AgentShield (Meta-automation & Security)

### Skill Creator (Chia sẻ trong team / phân tích commit hàng loạt, v.v.)

ECC cung cấp một luồng để trích xuất pattern từ lịch sử commit và sinh ra SKILL/instinct. ([GitHub][1])
(Nó xem các tính năng GitHub App như phân tích 10k+ commit và chia sẻ trong team là “nâng cao.”) ([GitHub][1])

### AgentShield (Kiểm toán bảo mật cho cấu hình)

ECC đặc biệt khuyến nghị AgentShield, công cụ quét chính cấu hình `.claude/` để phát hiện:

* secrets
* permissions
* hook injection
* rủi ro MCP
* cấu hình agent
  ([GitHub][1])

Nó thậm chí còn mô tả một pipeline `--opus` với **ba agent (red-team / blue-team / auditor)** — đây là kiểu “thực sự nâng cao”, vì nó suy luận về chuỗi tấn công chứ không chỉ grep đơn thuần. ([GitHub][1])

---

## 13-10. Tùy chọn nâng cao J: Điều phối đa mô hình (`/multi-plan`, v.v.)

ECC v1.4.0 có các lệnh như `/multi-plan`, `/multi-execute`, `/multi-workflow` cho cộng tác đa agent/đa mô hình (được liệt kê là tính năng mới trong README tiếng Nhật). ([GitHub][2])

Từ định nghĩa command, có vẻ nó giả định những tiền đề khá phức tạp, ví dụ:

* Chuyển đổi giữa Codex / Gemini
* Tăng cường prompt bằng các tool bổ sung (MCP)
* Tạo file plan → rồi triển khai, v.v.
  ([GitHub][22])

### Vì sao nó là nâng cao?

* **Nhiều phụ thuộc hơn** (nhiều mô hình hơn, nhiều thiết lập hơn, nhiều điểm lỗi hơn)
* Nếu không có governance, sẽ không rõ “mô hình nào đã quyết định điều gì”
* Upside lớn, nhưng cần thiết kế vận hành

> Với sở thích của bạn (chèn Codex review ở Phase 5),
> hướng điều phối đa mô hình của ECC là “cao hơn một tầng” (phân công lao động đa mô hình đầy đủ),
> nên an toàn hơn nếu giữ nó riêng như một nhóm “tùy chọn nâng cao”.

---

## 13-11. Tham chiếu nhanh: Chèn các tùy chọn nâng cao vào đâu trong SDD (Giai đoạn 0–9)

Ánh xạ gần đúng vào thiết kế phase của bạn:

* **Giai đoạn 0–1 (làm chắc spec)**

  * research context (`contexts/research`) ([GitHub][11])
  * tối ưu token (chọn mô hình, thu hẹp MCP) ([GitHub][1])
  * sub-agent (chia nghiên cứu) + Iterative Retrieval ([Claude Code][17])

* **Giai đoạn 2–4 (quy tắc / plan / góc nhìn review)**

  * dynamic prompt injection (review context) ([GitHub][10])
  * định nghĩa eval (Eval Harness) ([GitHub][15])

* **Giai đoạn 5 (triển khai → self-check → Codex → human)**

  * dev context ([GitHub][9])
  * Verification Loop (chuẩn hóa self-check) ([GitHub][14])
  * hooks (format / typecheck / console warn) ([GitHub][3])

* **Giai đoạn 6 (triển khai test)**

  * dev context + Verification Loop + Eval (đánh giá regression) ([GitHub][9])

* **Giai đoạn 8 (report)**

  * review context (sắp xếp kết quả theo mức độ nghiêm trọng) ([GitHub][10])
  * report hóa kết quả verify/eval (Eval Harness có cả định dạng report) ([GitHub][15])

* **Giai đoạn 9 (bảo trì định kỳ)**

  * AgentShield (kiểm toán cấu hình) ([GitHub][23])
  * continuous learning v2 (kiểm kê instinct → evolve) ([GitHub][8])
  * sắp xếp MCP/hook (tránh bật quá nhiều) ([GitHub][1])

---

## 13-12. Thứ tự đưa vào khuyến nghị (Lộ trình “không tai nạn” thân thiện với người mới)

README của ECC nói: “Hãy bắt đầu từ thứ phù hợp với bạn, bỏ những gì không cần, rồi thêm pattern của riêng bạn.” ([GitHub][1])
Theo tinh thần đó, một thứ tự áp dụng thực tế là:

### Bước 1 (ít rủi ro, hiệu quả lớn)

* Thu hẹp MCP (giữ ngữ cảnh) ([GitHub][1])
* Strategic Compaction (cải thiện thời điểm `/compact`) ([GitHub][1])
* Verification Loop (một mẫu chuẩn cho self-check) ([GitHub][14])

### Bước 2 (tự động hóa giúp tăng tốc và chất lượng)

* hooks (format / typecheck / console warn) ([GitHub][3])
* chế độ vận hành: review/dev/research ([GitHub][9])
* phân công sub-agent + Iterative Retrieval ([Claude Code][17])

### Bước 3 (“thực sự nâng cao”: cần thiết kế vận hành)

* Eval Harness (EDD, pass@k) ([GitHub][15])
* memory persistence (SessionStart/End/PreCompact) ([GitHub][4])
* continuous learning v2 (instinct → evolve) ([GitHub][8])
* song song hóa (fork/worktree/cascade, two-instance kickoff) ([DeepWiki][21])
* điều phối đa mô hình (`/multi-plan`, v.v.) ([GitHub][22])

---

## 13-13. Cuối cùng: Ý nghĩa trong SDD của bạn, gói gọn trong một câu

**Các tùy chọn nâng cao “nâng hạng” Claude Code từ một “người thông minh” thành một “quy trình phát triển thông minh.”** ([GitHub][2])

* Có thể phục hồi ngay cả sau khi thất bại (checkpoint / verify / eval)
* Có thể tiếp tục ngay cả khi ngữ cảnh bị đứt (memory / persistence)
* Mở rộng khi khối lượng công việc tăng lên (sub-agent / song song)
* Team có thể tái lập được (rules / hooks / skills / instincts)

Đến lúc đó, AI không còn là “người hỗ trợ” nữa — nó trở thành **một phần của hệ thống sản xuất trong phát triển**. Đó chính là “độ nâng cao thật sự” theo nghĩa của ECC. ([GitHub][2])

---

[1]: https://github.com/affaan-m/everything-claude-code "https://github.com/affaan-m/everything-claude-code"
[2]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/docs/ja-JP/README.md "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/docs/ja-JP/README.md"
[3]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/hooks/hooks.json "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/hooks/hooks.json"
[4]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/scripts/hooks/session-start.js "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/scripts/hooks/session-start.js"
[5]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/scripts/hooks/pre-compact.js "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/scripts/hooks/pre-compact.js"
[6]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/scripts/hooks/session-end.js "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/scripts/hooks/session-end.js"
[7]: https://code.claude.com/docs/en/hooks "https://code.claude.com/docs/en/hooks"
[8]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/skills/continuous-learning-v2/SKILL.md "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/skills/continuous-learning-v2/SKILL.md"
[9]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/contexts/dev.md "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/contexts/dev.md"
[10]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/contexts/review.md "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/contexts/review.md"
[11]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/contexts/research.md "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/contexts/research.md"
[12]: https://deepwiki.com/affaan-m/everything-claude-code/12.2-token-optimization-strategies "Token Optimization Strategies | affaan-m/everything-claude-code | DeepWiki"
[13]: https://code.claude.com/docs/ja/mcp "https://code.claude.com/docs/ja/mcp"
[14]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/skills/verification-loop/SKILL.md "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/skills/verification-loop/SKILL.md"
[15]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/skills/eval-harness/SKILL.md "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/skills/eval-harness/SKILL.md"
[16]: https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
[17]: https://code.claude.com/docs/en/sub-agents "https://code.claude.com/docs/en/sub-agents"
[18]: https://deepwiki.com/affaan-m/everything-claude-code/12.1-agent-delegation-and-orchestration "Agent Delegation & Orchestration | affaan-m/everything-claude-code | DeepWiki"
[19]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/commands/orchestrate.md "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/commands/orchestrate.md"
[20]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/skills/iterative-retrieval/SKILL.md "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/skills/iterative-retrieval/SKILL.md"
[21]: https://deepwiki.com/affaan-m/everything-claude-code/12.3-parallelization-patterns "Parallelization Patterns | affaan-m/everything-claude-code | DeepWiki"
[22]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/commands/multi-plan.md "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/commands/multi-plan.md"
[23]: https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/skills/security-scan/SKILL.md "https://raw.githubusercontent.com/affaan-m/everything-claude-code/main/skills/security-scan/SKILL.md"
