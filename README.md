# 2food

> **Đối tượng đọc:** toàn team (PO, BA, Designer, Dev, QC) và người mới vào dự án. File này không giả định bạn đã biết lịch sử dự án hay cách dùng AI. Hướng dẫn cho AI agent nằm trong các file `CLAUDE.md`.

Thư mục dự án của 2food, app khách đặt đồ ăn giao tận nơi, dùng chung cho PO, BA, Designer, Dev, QC và AI agent của từng người. Thư mục được tổ chức để chịu được nhiều tính năng và truy nguồn được từ bất kỳ tài liệu nào.

> Xem design system và màn hình trên trình duyệt: [flowstage/README.md](flowstage/README.md).

## Glossary

- **Vùng:** thư mục cấp 1 của dự án, mỗi vùng có một role sở hữu (ví dụ `qa/` của QC).
- **Tính năng:** một phần của sản phẩm có PRD, SRS riêng.
- **Feature ID:** mã cố định của một tính năng, dạng `F<3 số>-<slug>`, ví dụ `F001-food-ordering`; không đổi khi đổi tên hiển thị.
- **Feature registry:** bảng `planning/features.md`, mỗi tính năng một hàng, từ ID ra mọi tài liệu.
- **Screen inventory:** file `planning/<ID>.md`, liệt kê các màn của một tính năng, state cần có, nguồn SRS và tiến độ prototype.
- **Khâu:** một chặng làm design của một tính năng: research, flow, prototype, review, handoff.
- **Bản gốc / bản làm việc:** bản gốc là tài liệu nhận từ bên ngoài, nằm ở `sources/<ID>/`, không ai sửa; bản làm việc là PRD, SRS trong `doc/` mà PO, BA cập nhật.
- **CLAUDE.md:** file hướng dẫn cho AI agent; agent tự đọc khi được mở ở thư mục này. Người không cần đọc.
- **Mã trần:** mã viết không kèm tính năng, ví dụ `BR-NN`; chỉ dùng trong tài liệu của chính tính năng đó.
- **Open Questions:** danh sách câu hỏi, mâu thuẫn chưa chốt; của tính năng ở `decisions/open-questions/<ID>.md`, cấp sản phẩm ở `decisions/README.md`.
- **Research:** khâu đầu của design: xem các app thật giải quyết cùng bài toán thế nào, ghi điều đáng học, nên tránh kèm ảnh dẫn chứng.
- **Mobbin, component.gallery:** hai nguồn research; Mobbin là thư viện ảnh màn hình app thật, component.gallery tổng hợp component của nhiều design system.
- **Mermaid:** cách vẽ sơ đồ bằng chữ trong file Markdown; GitHub và nhiều trình xem Markdown hiện được thành hình.
- **kebab-case:** kiểu đặt tên viết thường, nối các từ bằng gạch ngang, ví dụ `order-tracking.md`.
- Thuật ngữ nghiệp vụ và luật mã (SCR, BR, MSG, UC): xem [context/glossary.md](context/glossary.md).

## Overview

2food là một sản phẩm gồm nhiều tính năng. Hiện có một tính năng: F001 Đặt ship đồ ăn (chọn quán và món, đặt đơn, theo dõi đơn, đánh giá và báo sự cố).

- Danh sách tính năng và mọi tài liệu của từng tính năng: [planning/features.md](planning/features.md).
- Thông tin cấp sản phẩm (các phần của sản phẩm, ràng buộc chung): [context/product-brief.md](context/product-brief.md). Bài toán và phạm vi của một tính năng: PRD của tính năng đó.
- Người dùng: [context/persona.md](context/persona.md).

## Start Here

Mỗi role có một điểm bắt đầu và một vùng mình sở hữu. Sở hữu nghĩa là chỉ role đó sửa nội dung; role khác đọc và góp ý. File của một tính năng (PRD, SRS, screen inventory, design) tra ở [planning/features.md](planning/features.md).

| Bạn là | Đọc trước | Khi cần X thì mở | Bạn sở hữu |
|---|---|---|---|
| PO | [context/product-brief.md](context/product-brief.md) | Mục tiêu, chỉ số → PRD mục 1.3, 8 · Phạm vi → PRD mục 3 · Câu hỏi và câu đã chốt → PRD mục 10 (Câu hỏi mở) · Thêm tính năng → mục Adding a Feature | `context/`, `doc/po/`, cùng Designer: feature registry |
| BA | [context/glossary.md](context/glossary.md) | Business rule → SRS mục 3 · State → SRS mục 4 · Mâu thuẫn đang mở → `decisions/open-questions/<ID>.md` · Nhận bản gốc mới → mục Updating Sources trong [quyết định working-copy](decisions/20261128-working-copy-vs-sources.md) | `doc/ba/` |
| Designer | [planning/features.md](planning/features.md) | Màn còn thiếu, state → screen inventory · Flow → `design/features/<ID>/flow.md` · Mô tả màn → SRS mục 7 · Research flow → `design/features/<ID>/research/` · Component → `design/design-system/<component>/` (base), `design/snowflake/<component>/` (nghiệp vụ) · Báo tiến độ → bảng Progress | `design/`, `planning/` |
| Dev | [context/glossary.md](context/glossary.md) | Spec từng màn → `design/features/<ID>/handoff/` (chưa có) · API → SRS mục 8 · Thông báo → SRS mục 9 · Hiệu năng, bảo mật → SRS mục 10 | Chưa có vùng riêng; nhận bàn giao ở `design/features/<ID>/handoff/` |
| QC | [planning/features.md](planning/features.md) | State cần test → screen inventory · Mã liên quan một màn → `planning/_generated/code-index/<ID>.md` · Acceptance criteria → PRD mục 7 · Thông báo → SRS mục 9 · Tên file test case → `qa/<ID>/scr-<NN>-<tên màn>.md` | `qa/` |

`decisions/` là vùng chung: ai chốt quyết định thì ghi file mới.

## Document Map

Mọi PRD (`doc/po/prd/<ID>.md`) và SRS (`doc/ba/srs/<ID>.md`) theo cùng một cấu trúc mục; bảng này áp dụng cho mọi tính năng. Chỉ đọc mục cần, không đọc cả file.

| Cần biết | Mở |
|---|---|
| Bối cảnh, vấn đề, mục tiêu đo được | PRD mục 1 |
| Nhóm người dùng | PRD mục 2 |
| Trong và ngoài phạm vi | PRD mục 3 |
| Nguyên tắc sản phẩm | PRD mục 4 |
| User story, acceptance criteria | PRD mục 7 |
| Chỉ số theo dõi, rủi ro, câu hỏi mở | PRD mục 8, 9, 10 |
| Business rule (BR) | SRS mục 3 |
| State của nút, đối tượng nghiệp vụ | SRS mục 4 (4.N ứng với bước N của flow) |
| Use case (UC): luồng chính, thay thế, lỗi | SRS mục 5 |
| Khách vào mỗi màn từ đâu | SRS mục 6 |
| Thành phần của từng màn (SCR) | SRS mục 7 |
| API | SRS mục 8 |
| Nội dung thông báo (MSG) | SRS mục 9 |
| Hiệu năng, riêng tư, accessibility, tracking | SRS mục 10 |

## Structure

Cấp 1 là vùng làm việc, mỗi vùng có role sở hữu; bên trong chia theo feature ID. Thứ dùng chung cho mọi tính năng để ngoài thư mục tính năng.

```text
de06-dat-ship-do-an/
├── README.md                     File này, cho team
├── CLAUDE.md                     Hướng dẫn cho AI agent
├── planning/
│   ├── features.md               Feature registry: từ ID ra mọi tài liệu
│   ├── <ID>.md                   Screen inventory của tính năng
│   └── _generated/code-index/    Chỉ mục mã, do script sinh
├── context/                      Product brief, glossary, persona (dùng chung)
├── doc/
│   ├── po/prd/<ID>.md            PRD bản làm việc (PO)
│   └── ba/srs/<ID>.md            SRS bản làm việc (BA)
├── design/
│   ├── features/<ID>/            research → flow.md → prototype → review → handoff (khâu chưa làm thì chưa có)
│   ├── design-system/<component>/  Token, component base (dùng chung)
│   ├── snowflake/<item>/         Item gắn nghiệp vụ của sản phẩm (L4, L5), ghép từ component của core
│   ├── _shared/research-viewer/  Trang xem ảnh research dùng chung
│   └── ux-writing/               Voice & tone, copy gắn MSG (dùng chung, chưa có)
├── qa/<ID>/                      Test case của tính năng (QC)
├── scripts/                      Script sinh chỉ mục mã
├── decisions/                    Quyết định đã chốt, mỗi quyết định một file
├── sources/<ID>/                 Bản gốc của tính năng, khoá sửa
└── .claude/                      Cấu hình quyền và skill (research flow, component, prototype) cho AI agent
```

## Traceability

Từ một tài liệu bất kỳ đều tìm ra được các tài liệu liên quan nhờ feature ID và mã nghiệp vụ.

- Mọi tài liệu của một tính năng mang cùng feature ID trong đường dẫn; bắt đầu tìm từ [planning/features.md](planning/features.md).
- Mã SCR (màn), BR (business rule), MSG (thông báo), UC (use case) là cục bộ trong một tính năng; khi nào viết mã trần, khi nào kèm tiền tố: [context/glossary.md](context/glossary.md) mục Code Rules.
- Từ một mã tìm nơi định nghĩa và mọi nơi nhắc tới: mở `planning/_generated/code-index/<ID>.md`. File này sinh bằng `python3 scripts/build-code-index.py` (xem [scripts/README.md](scripts/README.md)).
- Prototype (`design/features/<ID>/prototype/index.html`, mở bằng double-click): bật "Xem nguồn" để thấy mã gắn trên từng phần tử và mở nguyên văn tài liệu. `python3 scripts/check-prototype.py <ID> <step-slug>` kiểm prototype đủ mã, đủ state so với spec.

## Adding a Feature

Thêm một tính năng mới theo 6 bước; ai làm bước nào ghi trong ngoặc.

1. Chốt phạm vi tính năng trong PRD hoặc bằng một quyết định trong `decisions/` (PO).
2. Lấy ID kế tiếp trong [planning/features.md](planning/features.md), dạng `F<3 số>-<slug>` (PO).
3. Đặt bản gốc nhận từ bên ngoài (nếu có) vào `sources/<ID>/` (PO, BA).
4. Tạo PRD `doc/po/prd/<ID>.md` (PO), SRS `doc/ba/srs/<ID>.md` (BA), screen inventory `planning/<ID>.md` và `design/features/<ID>/CLAUDE.md` (Designer).
5. Thêm hàng vào cả hai bảng của [planning/features.md](planning/features.md) với link tới các file trên (PO).
6. Chạy `python3 scripts/build-code-index.py`; dải mã phải liền và screen inventory phải gắn đủ mã (Designer). SRS phải theo cấu trúc mục mà script đọc được: xem [scripts/README.md](scripts/README.md).

Không tạo thư mục rỗng; khâu nào bắt đầu làm thì tạo khâu đó. `qa/<ID>/` do QC tạo khi bắt đầu viết test case.

## Working With AI

Mở AI agent (ví dụ Claude Code) ngay tại thư mục gốc của dự án (thư mục chứa file này). Agent tự đọc `CLAUDE.md` ở đây và CLAUDE.md của vùng đang làm, nên không cần dán bối cảnh.

- Giao việc kèm feature ID và vùng, ví dụ "F001: cập nhật screen inventory sau khi dựng xong SCR-03".
- Research: nói "F001: research flow giỏ hàng cho SCR-05, SCR-06" hoặc "research component bottom sheet". Agent hỏi lại phạm vi rồi mới chạy; kết quả ở `design/features/<ID>/research/` (flow) hoặc `design/design-system/<component>/research/` (component). Mỗi lượt có `README.md` để đọc và `index.html` để xem ảnh (mở bằng double-click). Điều kiện: công cụ AI đang dùng phải được kết nối Mobbin MCP (người dùng tự thêm trong cài đặt công cụ); chưa có thì agent dừng và báo, không tự bịa dữ liệu. Research component cần thêm Node 18 trở lên.
- Prototype: nói "F001: dựng prototype Bước 3". Agent viết spec của bước rồi dừng chờ duyệt, duyệt xong mới dựng, chạy script kiểm tra, mở trình duyệt bấm thử và nhờ một agent khác verify; kết quả ở `design/features/<ID>/prototype/`. Điều kiện: bước đó đã có flow và research.
- Agent chỉ lấy nghiệp vụ từ `doc/`; chỗ thiếu hoặc mâu thuẫn nó ghi `[THIẾU: …]` / `[MÂU THUẪN: …]` thay vì tự đoán.
- **Giới hạn:** mở agent ở thư mục khác (thư mục cha, một vùng con) thì `CLAUDE.md` gốc và các khoá trong `.claude/settings.json` có thể không có hiệu lực.
- Khoá `sources/` và `_generated/` chỉ chặn công cụ sửa file của agent; nó không thay cho review. Mọi thay đổi của agent vẫn cần người kiểm tra.

## Rules

Các quy tắc giữ cho nhiều team cùng làm mà không lệch nhau.

- **Một nguồn sự thật:** mỗi nội dung chỉ nằm ở một chỗ, chỗ khác đặt link có số mục. Nghiệp vụ nằm ở `doc/`; trạng thái tính năng nằm ở feature registry.
- **Không sửa `sources/`:** bản gốc chỉ được thay cả file khi bên cung cấp tài liệu gốc gửi bản mới. Muốn đổi nội dung thì sửa bản làm việc ở `doc/` và ghi quyết định.
- **Không sửa tay `_generated/`:** sửa nguồn rồi chạy lại script.
- **Quyết định ghi vào `decisions/`:** cách ghi và danh sách quyết định hiện có ở [decisions/README.md](decisions/README.md).
- **Chỉ ghi điều còn dùng được về sau:** trạng thái hiện hành và ràng buộc người sau phải theo; không ghi lịch sử cân nhắc hay diễn biến trao đổi.
- Tên file, thư mục: tiếng Anh, kebab-case (feature ID giữ chữ F in hoa). Nội dung viết tiếng Việt.
