# Gói vận hành Spec-Driven Development (SDD)

## 0. Giả định (bối cảnh thực địa)

Giả định một đội 5 người phát triển hệ thống nghiệp vụ trên web, dùng nhiều tech stack như Java/C#/TypeScript. Vì chưa rõ quy mô của E2E test, ta chọn thiết kế theo hướng **bắt đầu nhỏ rồi tăng cường dần**. Giả định môi trường cloud (AWS/GCP/Azure) và IaC bằng Terraform, đồng thời vẫn để ngỏ khả năng on-premises.

## 1. Bức tranh lớn: Bản đồ quy trình / Danh sách deliverable / Danh sách quality gate

**(1) Mục tiêu:** Sắp xếp toàn bộ quy trình và deliverable chính sao cho có thể hiểu được trong một cái nhìn.
**(2) Ý nghĩa:** Làm rõ luồng phát triển/kiểm thử và thời điểm xác minh chất lượng để cả team và stakeholder có cùng nhận thức.
**(3) Đầu vào:** Yêu cầu dự án giả định, thông tin về quy trình hiện tại.
**(4) Quy trình:**

* (a) **Tạo process map:** Trực quan hóa từng bước từ requirements → design → implementation → testing → release, đồng thời xếp các deliverable chính (Request.md, Spec.md, design docs, test cases, documents, v.v.).
* (b) **Deliverables list:** Liệt kê các tài liệu và công cụ được tạo/cập nhật trong từng giai đoạn (ví dụ: ghi chú Obsidian, GitHub Issues/PR/ADR/Spec/Request).
* (c) **Quality gates list:** Tóm tắt các gate theo từng giai đoạn (3 mức độ nghiêm ngặt) như static analysis cục bộ (SAST, v.v.), static analysis trong CI, test coverage, điểm security check, v.v.

**(5) Deliverable đầu ra:** sơ đồ luồng quy trình, bảng danh sách deliverable, danh sách tiêu chí quality gate.
**(6) Quality gates:** Ví dụ: trong SonarQube, cấm merge nếu “new critical bugs = 0 và new critical vulnerabilities = 0” không được thỏa. Đồng thời bao gồm cả E2E và security checks.
**(7) Checklist:**

* Input/Output của từng giai đoạn có rõ ràng không?
* Deliverable (Request/Spec/design docs) có đầy đủ không?
* Tiêu chí quality gate đã được định nghĩa chưa?

**(8) Ví dụ thất bại → cải tiến:**
Nếu sơ đồ luồng còn mơ hồ → hãy ghi rõ tên deliverable và owner cho từng bước.
Nếu cấu hình quality-gate quá chặt/quá lỏng → hãy bắt đầu với gate lỏng hơn rồi tăng dần theo độ trưởng thành của dự án.

**(9) Ví dụ cụ thể:**

* **Ví dụ:** Deliverable ở giai đoạn requirements là “Request.md” và “User Stories.” Ở giai đoạn design, deliver “Spec.md” và “ADR.” Ví dụ quality gate: “Code review score ≥ 70%,” “New unit test coverage ≥ 80%.”

**(10) Templates:** Process map (sơ đồ Visio), bảng deliverables list (Markdown), danh sách tiêu chí quality gate (bảng).
**(11) Case examples:**

* Hệ thống nghiệp vụ web nói chung: phát triển service → thiết kế DB → phát triển API → triển khai UI → testing
* Xử lý batch: batch theo lịch bằng Java/Spring → test xác thực dữ liệu → test hiệu năng

**(12) Mẹo vận hành:** Hãy làm nó hiển thị cho toàn team và review/cập nhật định kỳ. Đặt các checklist cần thiết “ngay trên đường đi” để tránh mọi người lạc hướng và bị khựng lại.

## 2. Nền tảng thực thi: Chuẩn hóa môi trường / CI/CD / E2E / IaC (MVP / Khuyến nghị)

**(1) Mục tiêu:** Chuẩn hóa môi trường phát triển và kiểm thử, đồng thời đạt được tự động hóa nhất quán.
**(2) Ý nghĩa:** Ngăn bug và các vấn đề “chạy ở máy tôi / không chạy ở máy anh” do khác biệt môi trường, bảo đảm khả năng tái lập.
**(3) Đầu vào:** Yêu cầu về OS/runtime phát triển, yêu cầu cloud, công cụ sử dụng (CI service, IaC tools, v.v.).
**(4) Quy trình:**

* (a) **Cấu hình MVP:** Thiết lập môi trường tối thiểu (ví dụ: khởi động DB+API+UI bằng Docker Compose; chạy build → unit tests → quality gates cơ bản chỉ bằng GitHub Actions). Trước tiên, bảo đảm mọi người dùng cùng một môi trường cục bộ (containers). Quản lý secrets bằng GitHub Secrets hoặc Vault. Lưu deliverable (build outputs, logs) trong artifact storage.
* (b) **Cấu hình đầy đủ khuyến nghị:** Bổ sung E2E tests tự động (ví dụ: Playwright) và resiliency tests lên trên MVP. Dùng IaC (Terraform) để dựng AWS/GCP/Azure. Dùng CI/CD nhiều giai đoạn (GitHub Actions/Jenkins) (test → staging → production). Ví dụ: quản lý secrets bằng AWS Secrets Manager / GCP Secret Manager. Chỉ deploy sang test environment nếu tests pass. Để ổn định E2E, dùng explicit waits phù hợp với headless browser.
* (c) **Các bước áp dụng:**
  (1) Thiết lập local environment →
  (2) Tự động hóa basic analysis và unit tests trong CI →
  (3) Dựng test environment bằng IaC →
  (4) Đưa E2E vào →
  (5) Xây production pipeline →
  (6) Vận hành vòng lặp cải tiến
* (d) **Lưu trữ artifact:** Giữ container images, Terraform state, kết quả CI, và test logs trong artifact repository/storage.
* (e) **Chính sách secrets:** Dùng mock keys khi phát triển; trong CI chỉ dùng Vault/GitHub Secrets đã mã hóa.
* (f) **Ổn định E2E:** Để hấp thụ khác biệt độ trễ, hãy xác nhận sự tồn tại của element/trang đã tải xong trước khi test, khởi tạo DB về trạng thái sạch trước khi chạy test, v.v.
* (g) **Tiêu chí áp dụng IaC:** Ưu tiên khu vực có ảnh hưởng lớn tới production (network, hệ thống trọng yếu, database).

**(5) Deliverable đầu ra:** tài liệu hướng dẫn setup môi trường, file/script Docker Compose, định nghĩa pipeline CI/CD (YAML), mã IaC (Terraform).
**(6) Quality gates:** Pass static analysis ở giai đoạn CI, tỷ lệ thành công test = 100%, deploy tự động thành công, v.v.
**(7) Checklist:**

* App + DB có khởi động cục bộ bằng Docker Compose không?
* Tất cả tests có pass trong CI không?
* IaC có tái tạo được môi trường không?
* Secrets có bị lộ không?

**(8) Ví dụ thất bại → cải tiến:**
“Chạy cục bộ được nhưng fail trong CI” → thêm environment variables/dependencies cần thiết cho CI.
E2E không ổn định → rà lại test case và thêm cơ chế retry.

**(9) Ví dụ cụ thể:**

* **MVP:** Khởi động Next.js/Node.js + MongoDB bằng `docker-compose.yml`; chạy ESLint + Jest trong GitHub Actions.
* **Đầy đủ:** Dựng VPC+RDS+EKS trên AWS bằng Terraform; chạy CDK deployment qua GitHub Actions. Tự động hóa luồng UI của khách hàng bằng Playwright E2E.

**(10) Templates:**

* Mẫu `docker-compose.yml` (định nghĩa khởi động DB, API, UI)
* Ví dụ workflow GitHub Actions
* Terraform templates (VPC, EC2, RDS)
* Mẫu script test Playwright

**(11) Case examples:**

* TS/Next.js: local `npm run dev` → đảm bảo hành vi giống nhau bằng Docker + CI; đưa Firebase/Funkito vào.
* Java/Spring: local `mvn spring-boot:run` → Docker Compose + Sonar analysis → Cloud Build.
* C#/.NET: local `dotnet run` → Azure Pipelines/YAML → IIS deployment.

**(12) Mẹo vận hành:**

* Mọi người cùng dùng một môi trường local (Docker).
* Dùng cài đặt gate khác nhau cho PR và main (main nghiêm hơn).
* Đưa biện pháp chống flaky test vào từ sớm (retry, stabilization scripts).
* Modularize mã IaC và tham số hóa khác biệt môi trường bằng variables.

## 3. Gói chuẩn SDD (Dựa trên everything-claude-code)

### 3-1-A. Thiết kế tổng thể của Standard Pack

* **Cấu trúc thư mục:**

  * `/docs` (tài liệu ở cấp dự án)
  * `/spec` (thiết kế chi tiết như Spec.md)
  * `/requests` (quản lý Request.md)
  * `/plans` (kế hoạch phát triển/kiểm thử)
  * `/tasks` (task list / ToDo)
  * `/prompts` (thư viện prompt AI)
  * `/rules` (coding standards, security rules)
  * `/hooks` (Git hooks, CI hook scripts)
  * `/scripts` (utility scripts)
  * `/ci` (cấu hình CI/CD và pipeline definitions)
  * `/iac` (Terraform/CloudFormation, v.v.)
  * `/qa` (quy trình QA, test specifications)
  * `/templates` (Markdown/YAML templates)
* **Vai trò file và cách cập nhật:**

  * `Request.md`: định nghĩa yêu cầu (được tạo/cập nhật bởi Product Owner + BA).
  * `Spec.md`: thiết kế chi tiết (được SE và QA architect chỉnh sửa).
  * `ADR` / `DecisionLog.md`: bản ghi quyết định thiết kế (chia sẻ trong team, nối thêm khi cần).
  * `prompts/*.txt`: prompt AI (tích lũy/chia sẻ bởi developers).
  * `ci/workflow.yml`: định nghĩa CI (được quản trị viên CI version-control).
  * `DoD.md`: template Definition of Done (được process owner review/cập nhật).
  * **Trigger cập nhật:** Khi requirements thay đổi, sửa Request → PR → cập nhật Spec. Chạy kiểm tra format trước commit (`scripts/pre-commit`). Chạy xác minh CI khi merge PR.
* **Khác biệt giữa MVP và bản đầy đủ khuyến nghị:**

  * **MVP:** Chỉ cần template/cấu trúc thư mục tối thiểu (ví dụ: chỉ `/requests`, `/spec`, `/ci`).
  * **Khuyến nghị:** Cấu trúc thư mục đầy đủ cộng thêm tự động hóa (webhooks, ChatOps, v.v.). Điều này nâng hiệu suất dev và tăng khả năng chia sẻ/traceability. Ví dụ, giữ ADR dưới `/decision-log/` để hệ thống hóa lịch sử thay đổi thiết kế.
  * **Tham khảo:** Hãy tham khảo kỹ ví dụ thư mục trong [everything-claude-code repository](https://github.com/affaan-m/everything-claude-code?tab=readme-ov-file) và phản ánh chúng vào cấu trúc trên.

### 3-1-B. Chuẩn vận hành AI (Vai trò Claude Code / Codex / ChatGPT)

* **Phân vai:**

  * **Claude Code:** Dùng để hỗ trợ triển khai khi cần xử lý các tác vụ phức tạp và context rộng. Ví dụ: sinh code cho tính năng mới, thiết kế thuật toán, tạo test (bao gồm cả “break tests”).
  * **Codex:** Dùng cho code review và pre-PR review checks. Ví dụ: S1 code review trước PR, sinh comments trong CI review.
  * **ChatGPT:** Dùng để trao đổi điều chỉnh requirements/viết tài liệu, và thu thập feedback sau khi tạo AI mock. Đặc biệt hữu ích cho thảo luận ở giai đoạn requirement definition và tạo prompt.
* **Chọn mô hình theo từng phase:**

  * Requirement definition / thảo luận đặc tả: Google AI Studio, ChatGPT (hỗ trợ thảo luận giữa con người, phát hiện requirements)
  * Thiết kế đặc tả: Claude Code (sinh design docs và sample code)
  * Triển khai (①): Claude Code (dựa trên GPT-5-Codex) để triển khai code, vừa lập kế hoạch nhiều subtask vừa thực thi
  * Local static analysis (②): do con người chạy (Sonar)
  * Sinh break-test (③): Claude Code (tạo test case đa dạng)
  * Pre-PR S1 review (④): Codex (GPT-5-Codex) nhận git diff để nhận diện vấn đề nghiêm trọng (S1)
  * CI static analysis (⑤): SonarQube tự động
  * CI review (⑥): Codex nhận nội dung PR để xác thực chất lượng triển khai và các rủi ro còn lại
* **Điều cấm:** Không đưa thông tin mật hoặc mã nguồn sở hữu độc quyền cho LLM. Luôn để con người review kết quả trước khi áp dụng. Mô hình chỉ hỗ trợ test/review; trách nhiệm cuối cùng vẫn thuộc về con người.
* **Tránh trùng lặp:** Tạo bảng phân tách rõ static analysis và LLM nên phát hiện gì để tránh soi cùng một vấn đề. Ví dụ, **static analysis** tập trung vào “syntax errors và common-pattern vulnerabilities,” còn **LLM** tập trung vào “lỗ hổng business logic, exception handling, thiếu test.” Những finding của static analysis thì để công cụ xử lý; với LLM, hãy đưa diff trong specs và logs để nó tìm vấn đề đặc thù miền nghiệp vụ.
* **Chuẩn input cho AI:** Luôn cung cấp **git diff** mới nhất và **Spec/Request documents**. Chỉ tóm tắt những phần cần thiết của error logs và CI results. Ví dụ: Khi review PR, kèm `git diff --unified=0` và yêu cầu nó tóm tắt “line numbers, function names, và vấn đề.” Với logs, chỉ vào vị trí liên quan rồi xin feedback.

### 3-1-C. Rules, Templates, Hooks (tài sản thực chiến)

* **PR template (GitHub):**

  ```markdown
  ## Summary of changes
  - (Mô tả ngắn gọn những gì bạn đã làm)

  ## Checklist
  - [ ] Linked to Issue/Ticket
  - [ ] Code format passed (lint/formatter)
  - [ ] No critical bugs/vulnerabilities (Sonar OK)
  - [ ] Added unit tests / existing tests pass
  - [ ] Confirmed DoD items are satisfied
  ```
* **DoD template (theo phase):**

  * **Requirements:** Tài liệu yêu cầu có acceptance criteria và non-functional requirements; không có từ mơ hồ
  * **Design:** Hoàn tất design review; tạo ADR; hoàn tất phân tích tác động phụ thuộc
  * **Implementation:** Đã code review; static analysis pass; new critical issues = 0
  * **Testing:** Unit test coverage X%; đã thêm break-test cases; chạy E2E khi cần
  * **Release:** Docs được cập nhật; release notes được tạo; thử deploy thành công
* **Review perspective templates (ví dụ):**

  * **S1 review perspectives:** Tập trung vào các lỗi gây chết production (hỏng dữ liệu, bypass auth, tính sai tiền, v.v.). Khuyến nghị format Hỏi-Đáp: finding → evidence → fix proposal → additional test ideas.
  * **Code review thông thường:** readability, structure, naming, loại bỏ dead code.
  * **Security review:** OWASP Top 10, quản lý key/password, đăng nhập an toàn, v.v.
* **Break-test generation template:** Với mỗi case, bao phủ “(1) mục đích, (2) đầu vào tiên quyết, (3) bước thực hiện, (4) expected result, (5) vấn đề nghi ngờ nếu fail,” ở dạng bảng (ví dụ: CSV/Markdown table).
* **CI quality gates (3 mức):**

  * **Nới lỏng:** new critical bugs/vulns = 0; hotspots có thể tồn tại (cần review)
  * **Chuẩn:** như trên + hotspots đã được review; coverage ≥ 70%
  * **Nghiêm ngặt:** như trên + new smells = 0; complexity thresholds; dependency license checks, v.v.
* **Minutes → Decision Log template (cho Obsidian):**

  ```markdown
  # Tên cuộc họp (YYYY-MM-DD)
  - **Attendees:** A, B, C
  - **Agenda:** XXX
  - **Decisions (Decision Log):**
    1. Chủ đề 1: Quyết định ●● (lý do/ghi chú)
    2. Chủ đề 2: Quyết định ×× (lý do/ghi chú)
  - **Next TODOs:**
    - TODO item (owner, due date)
  ```
* **Ví dụ hooks/scripts:**

  * Tự động chạy `npm run lint` hoặc `npm test -- --max-old-space-size=4096` bằng `.git/hooks/pre-commit`.
  * Bot script kiểm tra PR có kèm Issue link hay không.

### 3-1-D. Ba case study cụ thể

* **Case 1 (Next.js + API + DB):**

  * **Tổng quan:** Ứng dụng web với Frontend (React/Next.js) + Node.js API + MongoDB.
  * **Cách dùng standard pack:** Định nghĩa feature list và user stories trong `Request.md`, đồng thời ghi lại trong Obsidian. Ghi rõ API endpoint specs và DB schema trong `Spec.md`.
  * Rules: kiểm thử logic UI phía frontend và logic API riêng biệt; xác thực integration bằng E2E. Phát hiện bug bằng static analysis (SonarJS).
  * **Lược bỏ:** Nếu requirements đơn giản thì có thể bỏ `Spec.md` và giữ thiết kế nhẹ.
    **Bổ sung:** Nếu cần authorization logic, thêm đặc tả tích hợp OAuth bên ngoài.
* **Case 2 (Java/Spring + Batch + DB):**

  * **Tổng quan:** Hệ thống lõi thiên về backend với xử lý dữ liệu theo batch.
  * **Cách dùng pack:** Làm rõ data flow và user-view stories trong `Request.md`. Tự động sinh break-test cases cho kiểm thử dữ liệu lớn (huge input tests).
  * **Lược bỏ:** Không cần template UI.
  * **Bổ sung:** Static analysis rules riêng cho JPA/Hibernate; ghi rõ hành vi retry khi batch fail trong spec.
* **Case 3 (C#/.NET + Web API + External Integrations):**

  * **Tổng quan:** .NET Web API với nhiều tích hợp SaaS.
  * **Cách dùng pack:** Ghi lại contract cho từng external API (contract tests) trong `Spec.md` và chuẩn bị test data cho mock.
  * **Lược bỏ:** Với scenario nhỏ chỉ dùng một bảng thì tránh viết đặc tả dư thừa quá chi tiết.
  * **Bổ sung:** Rule quản lý tài nguyên cho nhiều tích hợp; tăng cường security review (authz, audit logs).

## 4. Requirement Definition: AI Mock-Driven (Google AI Studio + Obsidian + GitHub)

### 4-2-A. Vòng lặp lặp lại của “AI Mock-Driven Requirements Definition”

* **Mục tiêu:** Ngay từ giai đoạn requirements, nhanh chóng dựng mock chạy được (xác minh giả thuyết) → sửa requirements → hình thành đồng thuận, để loại bỏ thiếu sót và mâu thuẫn từ sớm.
* **Quy trình:**
  (1) **Lập giả thuyết:** Sắp xếp các giả thuyết về requirements (user stories, feature list) trong Obsidian/Google AI Studio. Sinh AI mock trong AI Studio (ví dụ: UI flows, pseudo APIs).
  (2) **Xác minh:** Team tương tác với mock do AI tạo để kiểm tra flow, từ đó phát hiện feedback (thiếu tính năng, vấn đề usability).
  (3) **Cập nhật requirements:** Sửa `Request.md` và thêm acceptance criteria dựa trên feedback.
  (4) **Thống nhất:** Hiển thị diff cho stakeholder (PO, đại diện khách hàng) và đạt đồng thuận cuối cùng. Lặp lại theo chu kỳ **hàng ngày/hàng tuần**.
* **Kiểm tra chất lượng:** Loại bỏ từ mơ hồ (ví dụ: “đủ tốt”); làm rõ acceptance criteria (Given-When-Then); bổ sung non-functional requirements (performance/security), constraints, priority, risks, và success metrics (KPIs).
* **Xây đồng thuận:** Xác định trước người phê duyệt (ví dụ: PO, architect). Highlight diff của spec. Đặt tiêu chí kết thúc thảo luận (timebox, đã quyết định xong, v.v.). Online: chia sẻ AI Studio links. Offline: dùng PDF/HTML hiển thị phần thay đổi.

### 4-2-B. Kiến trúc thông tin Obsidian (ví dụ)

* **Cấu trúc thư mục:** Trong Vault của dự án, định nghĩa các thư mục như `01-Requirements/` (requirements), `02-Design/`, `03-DecisionLog/`, `04-Tests/`, v.v.
* **Quy tắc đặt tag:** Thêm mã requirement như `REQ-0001` hoặc tên epic để dễ tìm kiếm. Dùng cross-links để liên kết “related requirements” và “related issues.”
* **Quy ước đặt tên:** Dùng `yyyyMMdd_Title.md` để quản lý theo chuỗi thời gian, hoặc `REQ-FeatureName`.
* **Chiến lược linking:** Liên kết requirements ↔ tasks ↔ tests để bảo đảm traceability. Tận dụng tối đa bidirectional links của Obsidian để nối các trang liên quan.
* **Decision Log:** Giữ các quyết định thiết kế và lý do trong tài liệu ADR. Ví dụ: “Chọn DB – 2025-11-01: Áp dụng RDBMS hiệu năng cao.” Quản lý lịch sử thay đổi bằng tính năng history của Obsidian hoặc Git commit logs.
* **Source of Truth:** Xem `Request.md` là single source of truth cho requirements, và dẫn xuất design/tests từ đó. Chỉ dùng Obsidian cho giải thích bổ sung; đảm bảo tất cả hạng mục quan trọng đều được ghi lại và đồng bộ.

### 4-2-C. Thiết kế lưu trữ GitHub (ví dụ)

* **Vị trí đặt deliverable:**

  * `Request.md` dưới `/requests`
  * `Spec.md` dưới `/spec` (khi cần)
  * Kế hoạch release dưới `/plans`
  * Quản lý issue (stories/tasks) dưới `/tasks`, liên kết với PR/Issues
  * Design decision records (Markdown) dưới `/docs/ADR`
  * Thiết kế test-case và data dưới `/tests/TestSpec` và `/tests/TestData`
* **Vận hành PR:**

  * Reviewers: ít nhất 2 người tùy theo quy mô tính năng (bao gồm leader/security owner).
  * Điều kiện approve: tối thiểu 2 approvals; CI gates phải pass.
  * Labels: loại (“bugfix,” “feature,” v.v.), mức rủi ro (S0/S1/S2), v.v.
  * Merge strategy: Squash hoặc Rebase với chính sách `main`. Nếu có issue nghiêm trọng thì cấm merge.
* **Liên kết issue và docs:** Thêm mục “Related documents” vào issue templates. Luôn liên kết `Request.md`/`Spec.md` trong issue comments hoặc PR để traceability lên upstream requirements được rõ ràng.

### 4-2-D. Ví dụ cụ thể (Tốt / Xấu → Cải thiện)

* **Ví dụ requirement xấu:** “Người dùng có thể đăng nhập bình thường.” (mơ hồ)

  * Vấn đề: “có thể” là gì thì không rõ; thiếu non-functional requirements (security); không có acceptance criteria.
* **Ví dụ đã cải thiện:**

  * *User story:* “Một người dùng đã xác thực đăng nhập vào hệ thống bằng ID/password của họ.”
  * *Acceptance criteria (Given-When-Then):*

    * Given: có một người dùng đã đăng ký; When: họ nhập ID/PW đúng và bấm Login; Then: họ được chuyển sang màn hình chính (đăng nhập thành công).
    * Bao gồm cả negative cases: ví dụ, mật khẩu sai thì hiển thị thông báo lỗi.
  * *Non-functional:* Cảnh báo nếu số lần đăng nhập vượt quá 10 lần/phút; dùng TLS 1.2 trở lên.
* **Ví dụ: chuyển user story → acceptance criteria:**

  * *Story:* “Khách hàng có thể tìm kiếm sản phẩm” → *Acceptance criteria:* “Given màn hình tìm kiếm, when nhập keyword và thực hiện tìm kiếm, then trả về danh sách sản phẩm liên quan.”

## 5. Request.md / Spec.md (Chuẩn hóa bằng ChatGPT)

### 5-3-A. Các mục bắt buộc cho Request.md

```markdown
# Tên tính năng
## 1. Mục tiêu / Bối cảnh
## 2. Phạm vi
## 3. Ngoài phạm vi
## 4. User Stories
## 5. Acceptance Criteria
## 6. Non-functional Requirements
## 7. Ràng buộc
## 8. Thuật ngữ
## 9. Giả định
## 10. Rủi ro
## 11. Success Metrics (KPI)
```

* **Ví dụ cách viết acceptance criteria:**

  * “Dạng Given-When-Then” hoặc “bảng góc nhìn.” Ví dụ:

    * Given: còn hàng; When: thêm hàng vào giỏ và thanh toán; Then: đơn hàng được xác nhận và tồn kho giảm.
    * Bảng góc nhìn: sắp xếp các bước/kết quả theo từng góc nhìn (happy path, error path, boundary values).

### 5-3-B. Tiêu chí tạo Spec.md

* **Quyết định có tạo hay không:** Nếu requirements có **độ phức tạp** hoặc **mức ảnh hưởng** cao, hãy bổ sung Spec.md. Ví dụ: performance requirements (“trả kết quả tìm kiếm trong vòng 1 giây”), compatibility (tương thích API cũ), migration (chiến lược chuyển dữ liệu), security (chi tiết auth), operations/monitoring requirements.
* **Trường hợp chỉ Request là đủ:** CRUD đơn giản hoặc tính năng nhỏ.
* **Trường hợp cần Spec:** external integrations, phối hợp nhiều hệ thống, hoặc non-functional requirements là trọng yếu.

### 5-3-C. Ba ví dụ cụ thể (Request → Spec → Plan → Tasks)

* **Ví dụ 1 (CRUD đơn giản):**

  * *Request.md:* Tên tính năng “Đăng ký sản phẩm,” mục tiêu, story “Admin thêm sản phẩm mới,” ví dụ acceptance (input fields, hoàn tất bình thường).
  * *Spec.md (ví dụ ngắn):* thiết kế bảng DB, chi tiết input màn hình, exception handling (phát hiện mã sản phẩm trùng), non-functional (số lượng đăng ký đồng thời tối đa).
  * *Plan/Tasks:* Tạo issues như “UI development,” “API implementation,” “DB design,” “unit test creation,” v.v.
* **Ví dụ 2 (Có authentication/authorization):**

  * *Request.md:* “Đăng nhập cổng nội bộ,” “chỉ admin mới được đăng ký dữ liệu,” v.v. Non-functional: session timeout 30 phút.
  * *Spec.md:* chi tiết auth flow (SSO/OAuth), permission tables, JWT signing algorithm, error screens.
  * *Plan/Tasks:* triển khai external IdP integration, chọn thư viện JWT, access control tests.
* **Ví dụ 3 (Tích hợp external API):**

  * *Request.md:* “Tích hợp dịch vụ thanh toán bên ngoài” (third-party requirements). Ghi rõ cả hành vi khi thất bại.
  * *Spec.md:* API specs (request/response JSON schemas), retry/timeout design, fallback processing.
  * *Plan/Tasks:* dựng mock server cho test environment, triển khai API client, negative test cases.
* **Đầu ra:** Cung cấp mẫu Request.md/Spec.md ngắn, có thể copy-paste, bám theo đúng các heading (theo format template).

### 5-3-D. Prompt cho ChatGPT

* **Ví dụ input:** GitHub PR diffs hoặc nhiều issue/design docs.
* **Định dạng output:** nêu rõ format như bullet list hoặc bảng.
* **Điều cấm:** Để tránh truy cập môi trường và rò rỉ secrets, hãy dùng text summaries thay vì đưa nguyên code.
* **Ví dụ:**

  * Gợi ý cập nhật requirements từ diff:
    `Bạn là một requirements engineer. Dựa trên các thay đổi trong PR này, hãy liệt kê những requirements nào trong Request.md cần cập nhật, và gợi ý acceptance criteria mới.`
  * Phát hiện mâu thuẫn trong đặc tả:
    `Phân tích Spec.md này và liệt kê các non-functional requirements còn thiếu hoặc các điểm xung đột với Request.md.`

## 6. Quy trình triển khai + kiểm thử mạnh nhất (Luồng ①–⑥)

### 6-4-A. Chi tiết luồng ①–⑥

Với mỗi bước, hãy ghi **(Mục tiêu / Inputs / Outputs / Quality Gates / Checklist / Ví dụ thất bại / Ví dụ cụ thể)**.

1. **Implementation (triển khai có AI hỗ trợ):**

   * Mục tiêu: Triển khai code theo requirements/design.
   * Đầu vào: Request/Spec docs, design docs, mã nguồn hiện có, issue summary.
   * Công việc: Dùng Claude Code để sinh code file theo design docs, chia nhỏ công việc thành subtasks trong khi triển khai.
   * Đầu ra: Code, unit tests, `Plan/Tasks` đã cập nhật.
   * Quality gates: lint/format checks, compile thành công, pass local Sonar analysis (critical bugs = 0).
   * Checklist: đặt tên biến nhất quán, có bao phủ exception handling, không còn TODO comments.
   * Thất bại → cải thiện:
     **Sinh sai code** → thêm error messages và test results vào prompt của Claude Code rồi sửa.
     **Code lộn xộn** → kiểm tra lại templates/rules và chỉ rõ style.
   * Ví dụ: Khi triển khai một screen component mới bằng Next.js, sinh code layout UI bằng Claude Code; nếu có lỗi thì đưa log lỗi vào prompt.

2. **Local Static Analysis (SonarQube Community (local Docker)):**

   * Mục tiêu: Phát hiện sớm vấn đề chất lượng code và lỗ hổng bảo mật.
   * Đầu vào: Mã đã triển khai.
   * Công việc: Phân tích toàn bộ codebase bằng SonarQube Community (local Docker).
   * Đầu ra: Danh sách issue (Bug, Vulnerability, Code Smell).
   * Quality gates: new critical bugs/vulns = 0 (giai đoạn đầu có thể nới lỏng), cho phép một số high-level smells nếu cần.
   * Kiểm tra: sửa tất cả critical warnings (ví dụ: SQL injection). Gắn hotspots làm mục review.
   * Thất bại:
     **Phát hiện critical bug** → quay lại vòng sửa code.
     **Phân tích fail do phụ thuộc môi trường** → đồng bộ cài đặt môi trường với CI.
   * Ví dụ: Sonar cảnh báo “possible null dereference” → thêm null checks.

3. **Sinh Break-Test (LLM review → tự động sinh test):**

   * Mục tiêu: Chuyển các khoảng trống khi chạy thật mà static analysis khó bắt được (**flaky, edge cases, exceptions**) thành tập test toàn diện.
   * Đầu vào: Spec của tính năng đã triển khai, code paths, danh sách góc nhìn test (boundary, error cases, v.v.).
   * Công việc: Ra lệnh cho Claude Code: “Liệt kê 10 break tests cho API/tính năng này,” rồi cho xuất kịch bản; format theo test framework (Postman, JUnit, v.v.).
   * Đầu ra: danh sách test case và test code.
   * Quality gates: xác nhận bao phủ của break tests được tạo; tỷ lệ thành công 100%.
   * Kiểm tra: không trùng lặp; mỗi case chỉ có một mục đích; expected results phải rõ.
   * Thất bại:
     **Tests mơ hồ** (expected results không rõ) → yêu cầu làm rõ expected results.
     **Thiếu case** → mở rộng góc nhìn bằng prompt bổ sung.
   * Ví dụ: Với order API, tạo các test như “hết hàng,” “đơn hàng đồng thời số lượng lớn,” “DB timeout,” rồi triển khai trong Postman.

4. **Pre-PR S1 Review (Codex):**

   * Mục tiêu: Ngăn bug cấp production bằng **con người + AI**.
   * Đầu vào: git diff (chỉ phần thay đổi).
   * Công việc: Đưa diff cho Codex và yêu cầu chỉ xuất các vấn đề fatal/security (S1) theo format “Finding → Evidence → Minimal fix example → Additional test idea.”
   * Đầu ra: danh sách comment review S1.
   * Quality gates: tất cả comment S1 đã được xử lý; không còn issue fatal.
   * Kiểm tra: Ghi rõ tiêu chí S1 (ví dụ: phá hủy dữ liệu, auth bypass, system crash).
   * Thất bại:
     **Bỏ sót S1** → review lại với ví dụ cụ thể trong template.
     **Quá nhiều finding nhiễu** → cưỡng chế ràng buộc “chỉ vấn đề nghiêm trọng”.
   * Ví dụ: Với một câu SQL mới thêm trong diff, chỉ ra “thiếu kiểm tra parameter có nguy cơ SQL injection.”

5. **CI Static Analysis (SonarQube Developer / SAST):**

   * Mục tiêu: Kiểm tra lại chất lượng code và bảo mật trước khi merge.
   * Đầu vào: mã mới nhất trên PR branch.
   * Công việc: Chạy phân tích bằng SonarQube Developer/SAST.
   * Đầu ra: báo cáo PASS/FAIL của branch quality gate.
   * Quality gates: gate chung của dự án (critical bugs = 0; new critical vulns = 0). Gate fail thì chặn merge.
   * Kiểm tra: xem số issue mới và dependency vulnerabilities (libraries), v.v.
   * Thất bại:
     **Gate đỏ** → sửa finding và thêm tests.
     **Build bị dừng vì issue mức thấp** → ban đầu chỉ cưỡng chế mức critical/critical.
   * Ví dụ: CI báo “new critical vuln = 1” → cập nhật thư viện liên quan rồi test lại.

6. **CI Review (Codex):**

   * Mục tiêu: Xác thực chất lượng tổng thể và độ bám đặc tả bằng AI.
   * Đầu vào: full PR diff và link tới issues/specs liên quan.
   * Công việc: Đưa thông tin PR cho Codex và yêu cầu nó xuất comment theo kiểu review: khớp thiết kế, thiếu test, gợi ý cải tiến.
   * Đầu ra: Codex review comments (khía cạnh chức năng và chất lượng code).
   * Quality gates: các finding quan trọng của Codex đã được xử lý.
   * Kiểm tra: prompt Codex bằng bảng góc nhìn (ví dụ: “Exception handling đã đủ chưa?” “Tests đã toàn diện chưa?”).
   * Thất bại:
     **Đầu ra không ổn định** → gắn thêm requirements cụ thể vào prompt.
     **Lặp lại finding mà static analysis đã biết** → thêm vào prompt: “hãy xét đến Sonar results hiện có.”
   * Ví dụ: Yêu cầu nó xác minh tính đúng đắn của API response → Codex gợi ý “thông báo lỗi chưa thân thiện với người dùng.”

### 6-4-B. Pre-PR S1 Review Template

* **Input:** chỉ `git diff`.
* **Output format:** bullet list dạng “(1) Finding: … (Reason: …) [Fix idea]”
* **Ví dụ định nghĩa S1:** “(1) bug có thể làm production dừng (2) phá hủy dữ liệu nghiêm trọng (3) security (auth/authz),” v.v. Chỉ liệt kê finding tương ứng.

### 6-4-C. Ví dụ chiến lược test theo ngôn ngữ

* **Java (Spring):**

  * **UT:** logic trong từng Service/Repository; controller unit tests với MockMVC.
  * **IT:** integration tests cho repository/service trên embedded DB (H2, v.v.). Mock external services bằng WireMock.
  * **E2E:** Chạy Spring Boot và xác thực scenario bằng RestAssured + DB thật. Bắt đầu với 3 kịch bản lõi. Ngay cả tính năng không có DB (auth) cũng có thể được bao phủ bằng IT.
* **C# (.NET):**

  * **UT:** unit tests cho MVC models/validations/service layer với xUnit/NUnit.
  * **IT:** kiểm tra tích hợp API với InMemory DB (EF InMemory) và HttpClient tests.
  * **E2E:** Web UI tests với Playwright/Cypress. Dùng stub cho external APIs.
* **TypeScript:**

  * **UT:** function/service logic với Jest; frontend UI components với React Testing Library/Jest.
  * **IT:** Supertest cho NestJS/Express để test lớp API+DB. Chạy MongoDB v.v. bằng Docker phục vụ test.
  * **E2E:** browser tests với Playwright. Cũng có thể dùng Postman/Newman cho APIs.
* **Theo kiến trúc:**

  * *Monolith không có DB:* ưu tiên UT (bao phủ hoàn toàn business logic bằng UT). Giữ IT ở mức tối thiểu.
  * *Nhiều tích hợp bên ngoài:* chuẩn bị API mocks; xác thực riêng bằng IT. Với E2E, bắt đầu từ 1–2 core flows (basic auth / representative feature).
  * *Async/batch:* bao phủ phần queue/scheduler-triggered bằng IT. E2E: 1–2 luồng như “đăng ký batch → xử lý → xác minh kết quả DB.”

### 6-4-D. Thiết kế theo giai đoạn cho CI Quality Gates

* **Ban đầu (nới lỏng):** chỉ yêu cầu *new* critical bugs = 0 và *new* critical vulns = 0. Hotspots chỉ cần review, không bắt buộc về 0. Không đặt ngưỡng cho coverage/smells/complexity.
* **Chuẩn:** thêm ngưỡng test coverage (ví dụ: ≥ 70%), yêu cầu bugs mức Medium+ = 0. Duplication và dependency scans ở mức cảnh báo.
* **Nghiêm ngặt:** new bugs = 0 ở mọi mức; smell thresholds (ví dụ: High+ = 0); overall coverage (ví dụ: ≥ 80%); giảm complexity và duplication; thêm license violation checks.
* **Ví dụ thất bại → đối sách:** Nếu gate quá chặt khiến CI chặn việc phát triển → đưa gate vào từng bước theo độ trưởng thành. Ở giai đoạn đầu có thể ưu tiên “kiểm tra chất lượng deliverable” và “điều kiện chỉ trên diff.” Hoãn các rule ít tác động tới cải tiến.

## 7. Chuẩn hóa “Break Tests” (Tăng cường chất lượng black-box)

### 7-5-A. Triết lý Break-Test

Thay vì chỉ self-review đơn giản bằng AI, hãy tạo test **chủ động cố gắng phá hệ thống**. Nhắm vào những vấn đề static analysis khó phát hiện như “runtime exceptions, vấn đề request đồng thời, lỗi boundary value.” Dù có giao cho AI làm, vẫn phải yêu cầu rõ ràng việc tạo attack scenarios và negative tests. Hãy giữ tư duy: “dù có làm hỏng code cũng phải test.”

### 7-5-B. Bộ góc nhìn bắt buộc

Định nghĩa bộ góc nhìn break-test chuẩn luôn phải xét đến.

* **Boundary values:** độ dài tối đa/tối thiểu, cận trên/cận dưới của số, kích thước mảng 0/1/n, ranh giới phân trang.
* **Negative cases:** null/chuỗi rỗng, sai kiểu, parameter không hợp lệ, CSV/JSON không hợp lệ, yêu cầu truy cập không được phép.
* **Concurrency:** nhiều request đồng thời (ví dụ: hai người cùng đặt hàng), xung đột transaction lock.
* **Order dependency:** thứ tự xử lý không hợp lệ (tham chiếu trước khi xóa), thiếu communication sequence.
* **Timeout/latency:** tình huống sát timeout, interface call bị trễ, API response delay.
* **Huge inputs:** đăng ký số lượng lớn, vượt giới hạn kích thước file upload.
* **Security-focused:** (ngoài các mục trên) request không auth/authz, thiếu CSRF token, SQL/command injection, parameter gây lộ thông tin.
* **Performance landmines:** tính toán nặng, vòng lặp lớn, test memory leak.
* **Consistency:** partial failures trong transaction, rollback, tình huống dữ liệu không nhất quán.

### 7-5-C. Test Design Template

```markdown
| Perspective | Input                              | Expected Result            | Post-processing / Log Check                          |
|------------|-------------------------------------|----------------------------|------------------------------------------------------|
| Negative 1 | Param ngoài phạm vi (ví dụ: -1)     | 400 error                  | Xác nhận error log ghi "invalid parameter"          |
| Boundary 1 | Cận trên của số (+1)                | Thông báo lỗi vượt giới hạn| DB không đổi, xác nhận log                          |
| Concurrency| Gửi đôi request cùng orderId        | Một thành công / một thất bại | Xác nhận conflict/lock logs                     |
| ...        | ...                                 | ...                        | ...                                                  |
```

* Mỗi case phải có **một mục đích, một expected result**. Nếu expected result mơ hồ thì đó được xem là lỗi thiết kế và **không được chấp nhận**. Luôn ghi suspected causes nếu nó fail.

### 7-5-D. Bốn ví dụ cụ thể (10+ mỗi ví dụ)

* **Ví dụ 1: Order Creation API (REST):**

  * *Góc nhìn:* [Concurrency] gửi đôi cùng order, [Boundary] quantity = max+1, [Boundary] quantity = 0, [Negative] ID chuỗi không hợp lệ, [Security] request không đăng nhập, [Timeout] mất mạng, [Huge] đơn hàng 1000 item, [Consistency] ép lỗi trong DB transaction, [Concurrency] nhiều loại tiền cùng lúc, [Boundary] đặt hàng đúng lúc tồn kho về 0.
  * *Expected:* xác minh phản hồi chấp nhận/từ chối, error codes, điều chỉnh tồn kho, rollback, v.v.
* **Ví dụ 2: Luồng màn hình có bảo vệ auth:**

  * *Góc nhìn:* [Security] truy cập trực tiếp URL của người khác, [CSRF] request thiếu token, [Order] Back/Forward giữa chừng, [Concurrency] sửa cùng lúc từ hai tab, [Negative] thao tác sau session timeout, [Boundary] nâng quyền trái phép, [Performance] mạng chậm, [Negative] nhét cookie không hợp lệ, [Consistency] DB rollback, [Concurrency] xung đột khi sửa tài nguyên dùng chung.
* **Ví dụ 3: Tích hợp external API:**

  * *Góc nhìn:* [Retry] thanh toán lỗi → retry 3 lần, [Idempotency] tránh gửi trùng, [Partial failure] bù trừ sau partial success, [Timeout] xử lý phản hồi chậm, [Negative] các mẫu lỗi 400/500 từ hệ ngoài, [Invalid SSL] lỗi xác minh chứng chỉ, [Huge] gửi payload lớn, [Auth] API key không hợp lệ, [Consistency] distributed transaction fail giữa chừng, [Mock switch] xác nhận phản hồi mock.
* **Ví dụ 4: Xử lý batch:**

  * *Góc nhìn:* [Huge] xử lý 10k records, [Mid-failure] lỗi giữa chừng → xác minh chạy lại, [Concurrency] khởi động batch hai lần, [Order] đảo ngược thứ tự step, [Re-run] retry sau lần fail trước, [Negative] file input bị hỏng, [Consistency] không có pre-commit check, [Performance] CPU tải cao, [Timeout] cấu hình DB timeout, [Negative] mất mạng.

## 8. Đặc tả Black-Box Test & Test Data (Hai tuyến)

**(1) Tuyến A: Đi ngược từ test code**

* Sau khi viết test code, hãy tạo một tài liệu đặc tả để lấp khoảng trống bao phủ. Dùng tài liệu này để bổ sung các góc nhìn còn thiếu lúc viết test và bảo đảm **traceability**.

**(2) Tuyến B: Requirements/spec → tests**

* Dùng `Request.md`/`Spec.md` làm điểm xuất phát để tạo test specs/data, từ đó phát hiện thiếu sót và mâu thuẫn.

**Bộ góc nhìn:**

* **Equivalence partitioning:** bao phủ các nhóm giá trị đại diện.
* **Boundary values:** test cạnh của khoảng số và độ dài chuỗi.
* **State transitions:** test chuyển trạng thái (login → thao tác → logout, v.v.).
* **Combinatorial:** test tổ hợp tham số.
* **Negative cases:** input ngoài dự kiến và điều kiện lỗi từ hệ thống bên ngoài.
* **Security:** auth/authz tests, vulnerability tests.
* **Performance:** tập dữ liệu lớn, kiểm tra throughput và response time.

**QA cuối cùng (bảo đảm của con người):**

* **Góc nhìn review:** độ bao phủ của test, tính hợp lệ của test data, khả năng tái lập của môi trường chạy test.
* **Accountability:** test lead ký vào test documents để bảo đảm chất lượng.
* **Sign-off:** QA leader ký xác nhận sau khi tất cả quality gates đều pass.
* **Regression:** Sau integration testing, định nghĩa chiến lược regression. Đưa các case sự cố vào regression tests để mỗi lần CI fail đều góp phần ngăn tái diễn.

## 9. Phân vai: Human/AI RACI, Work Breakdown, Review Responsibility (giả định team 5 người)

* **Ma trận vai trò (RACI):**

  * **Product Owner (PO):** owner của requirement definition (Responsible/Accountable), reviewer (Consulted).
  * **QA Architect / SDD designer:** thiết kế SDD và định nghĩa chuẩn chất lượng (Responsible), phê duyệt quality-gate cuối cùng (Accountable).
  * **Lead engineer:** quyết định kỹ thuật (Responsible), design review (Consulted), implementation (Contributing).
  * **Engineers:** implementation và unit tests (Responsible), code review (Contributing).
  * **AI (Claude/Codex/ChatGPT):** hỗ trợ implementation/review (Contributing), đưa ra đề xuất (theo nghĩa nào đó AI cũng là một “người tham gia”).
  * **QA engineers:** thiết kế/thực thi test (Responsible), báo cáo defect (Accountable).
* **Phân rã công việc:** phân vai qua các giai đoạn requirements → design → implementation → testing → release.
* **Trách nhiệm review:**

  * Requirements review: PO và QA architect
  * Design review: lead và QA architect
  * Code review (S1): lead + AI (Codex) được đánh giá theo chuẩn của khách hàng
  * Code review (chung): các thành viên review chéo lẫn nhau
  * Test case review: toàn bộ QA engineers
  * **Lưu ý:** Luôn ghi comment review trong PR; finding từ AI cũng phải được con người duyệt trước khi merge.

## 10. Bộ sưu tập Failure Pattern: Dấu hiệu → Nguyên nhân → Đối sách

* **Lệch giữa requirements/design:** requirements không rõ → design/implementation lệch → rework về sau.

  * *Nguyên nhân:* thống nhất từ sớm chưa đủ, quá nhiều cách diễn đạt mơ hồ.
  * *Đối sách:* dùng checklist review requirements; xác minh sớm bằng AI mocks.
    **Quality gate:** tỷ lệ làm rõ requirements = 100%.
* **Quality gates quá nghiêm:** CI không pass được; việc phát triển bị chững lại.

  * *Nguyên nhân:* static analysis rules quá chặt, áp quá mạnh vào dự án mới.
  * *Đối sách:* đưa gate vào từng bước theo độ trưởng thành. Cho phép chế độ tạm bỏ qua trong khi debug.
* **Phát sinh trùng lặp:** static analysis và LLM cùng cảnh báo một thứ.

  * *Nguyên nhân:* ranh giới giữa hai bên không rõ.
  * *Đối sách:* chia sẻ bảng ranh giới rõ ràng (static analysis = pattern; LLM = logic/test perspectives).
* **Testing mỏng:** độ bao phủ UT thấp; không có break tests.

  * *Nguyên nhân:* thiếu ưu tiên, bị áp lực thời gian.
  * *Đối sách:* biến perspective checklist thành bắt buộc trong flow; đặt coverage trong CI gates; dùng LLM hỗ trợ tạo test.
* **Flaky tests:** CI lúc pass lúc fail.

  * *Nguyên nhân:* test phụ thuộc môi trường, wait chưa đủ.
  * *Đối sách:* ổn định hóa (thêm timeout, retry, fixed seeds).
* **Khác biệt môi trường:** local OK / CI environment NG.

  * *Nguyên nhân:* công cụ phụ thuộc local environment, secrets bị rò.
  * *Đối sách:* đồng nhất hoàn toàn bằng Docker; thống nhất cấu hình CI dưới dạng code (IaC).

## 11. Bộ vận hành tối thiểu / Bộ vận hành lý tưởng (kèm các bước áp dụng)

* **Bộ vận hành tối thiểu (MVP):**

  * Pack tối thiểu, code + unit tests + CI cơ bản.
  * Môi trường: Docker Compose + GitHub Actions (build/unit tests).
  * Quy trình: chỉ tạo Request, làm QuickQA → triển khai → local static analysis → gửi PR.
  * *Các bước áp dụng:* (1) chốt format requirements (2) chuẩn bị Git repo (3) thiết lập CI đơn giản (4) chạy code review cơ bản.
* **Bộ vận hành lý tưởng (Full):**

  * Áp dụng full recommended pack; tận dụng AI tối đa; triển khai E2E và CD.
  * Môi trường: dựng nhiều environment bằng IaC (AWS/GCP/Azure) + CI/CD đầy đủ. E2E rộng bằng Playwright/Protractor, v.v.
  * Quy trình: requirements lặp bằng mock → thiết kế chi tiết → AI triển khai → break tests → AI review → quality gates → release production.
  * *Các bước áp dụng:* Sau MVP: (1) thêm CI gates nâng cao (2) thiết lập RACI và cơ chế review (3) làm giàu prompts/templates cho AI (4) tổ chức retro định kỳ để tích lũy mẹo.

## 12. Phụ lục: Templates có thể copy-paste

* **PR template:** (xem phía trên)
* **DoD template:** (xem phía trên)
* **Ví dụ định nghĩa CI gate (YAML):**

  ```yaml
  quality_gate:
    new_critical_issues: 0
    new_blocker_issues: 0
    coverage: 70
    # More conditions
  ```
* **Prompt templates:** (ví dụ) `<?`
* **YAML skeleton:** GitHub Actions:

  ```yaml
  name: CI
  on: [push, pull_request]
  jobs:
    build:
      runs-on: ubuntu-latest
      steps:
      - uses: actions/checkout@v2
      - run: npm ci
      - run: npm test
      - uses: SonarSource/sonarcloud-github-action@v1
  ```
* **Test table template:** (xem phía trên)

---
