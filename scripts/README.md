# Scripts

Script hỗ trợ truy nguồn; chạy tại thư mục gốc dự án, chỉ cần Python 3 (không cài thêm gì).

| Script | Làm gì | Chạy khi nào |
|---|---|---|
| `build-code-index.py` | Với mỗi tính năng trong `planning/features.md`: tìm nơi định nghĩa và mọi nơi nhắc tới từng mã SCR, BR, MSG, UC và token chi tiết (`SCR-NN#N`, `UC-NN#B/A/EN`, `S4.x:STATE`, `PRD:USn.m/ACNN`); báo mã nhắc mà không có định nghĩa, và mã có định nghĩa mà screen inventory chưa nhắc. Sinh `planning/_generated/code-index/<ID>.md`, `<ID>.json`, `<ID>.js` (bản `.js` cho prototype mở qua `file://`) | Sau khi sửa SRS, PRD, screen inventory hoặc file trong `design/features/<ID>/`, `qa/<ID>/`; khi thêm tính năng |
| `check-prototype.py <ID> <step-slug>` | Kiểm prototype của một bước so với spec và code index (mã có định nghĩa, đủ state, state có cách vào trong `STATES` hoặc `P.registerStates`; màn thuộc nhiều bước khi `data-step` có nhiều slug, đủ Coverage Checklist, phần tử tương tác có `data-src`, không link chết, không tài nguyên ngoài, MSG lấy từ code index, màn không chứa gì của prototype viewer, code index `.js` khớp `.json`, test logic). Sinh `design/features/<ID>/review/_generated/<step-slug>-coverage.md`. Chi tiết và giới hạn: `design/_shared/prototype-conventions.md` mục Automated Check | Sau khi sửa prototype hoặc spec của bước; chạy `build-code-index.py` trước |
| `check-contrast.py` | Lần chuỗi Semantic → Theme (`design/product/theme.css`) → Primitive rồi đo 18 cặp chữ / nền ở Light và Dark; exit khác 0 khi có cặp dưới 4.5:1 | Sau khi đổi theme, đổi bảng bậc trong `theme.css` của nền |
| `build-ds-manifest.py` | Đọc token, Component Index, spec, CSS của `design/design-system/` và `design/snowflake/`, màn và `flow-data.json` của từng tính năng; sinh `design/design-system/_generated/tokens.json`, `components.json` và dữ liệu cho trang `design/_shared/structure/index.html` (kèm bản một file `structure-standalone.html`); exit code khác 0 khi component trong Index thiếu spec, CSS hoặc CSS dùng token chưa khai | Sau khi sửa token, component, Component Index, hoặc sau khi dựng thêm màn |
| `build-flow-data.py` | Với mỗi tính năng có `design/features/<ID>/prototype/specs/`: đọc mục Screens & States và Transitions của mọi spec bước, sinh `design/features/<ID>/prototype/_generated/flow-data.json`, `flow-data.js` (màn, state kèm nhóm luồng main / alternative / exception / other theo token `UC-NN#B/A/E` đầu tiên ở cột Nguồn, transitions, đường nối màn → màn) cho Prototype OS đọc. In số liệu và số hàng Transitions không đọc ra màn ở ô Từ hoặc Tới; exit code khác 0 khi có State ID không thuộc file màn nào | Sau khi sửa mục Screens & States hoặc Transitions của spec bước, hoặc thêm, đổi tên file màn |
| `run-logic-tests.js <file test>` | Chạy case trong `design/features/<ID>/prototype/tests/<step-slug>.test.js` với `assets/logic/`, in JSON. Cần Node; `check-prototype.py` tự gọi, không có Node thì chỉ cảnh báo | Không chạy tay |

```bash
python3 scripts/build-code-index.py
python3 scripts/build-flow-data.py
python3 scripts/check-prototype.py F001-food-ordering cart-checkout
```

- SRS phải giữ cấu trúc để script nhận dòng định nghĩa: mục `## 3.` bảng `| BR-NN |`; mục `## 4.` mỗi `### 4.x` có bảng state (cột đầu là tên state viết hoa) hoặc sơ đồ mermaid; mục `## 5.` heading `#### UC-NN`, dưới đó các khối **Luồng chính** (bảng cột `Bước` 1..n), **Luồng thay thế** (A1…), **Luồng lỗi** (E1…); mục `## 7.` heading `### SCR-NN` kèm bảng có cột `#`; mục `## 9.` bảng `| MSG-NN |` có cột `Nội dung (VI)`.
- PRD mục 7: acceptance criteria dưới heading `##### USn.m` (hoặc thẳng dưới `#### UCn.` khi không có user story, token thành `PRD:UCn/ACNN`), mỗi dòng mở đầu `ACNN:`.
- File của tính năng được quét cả mã trần; file dùng chung (`decisions/`, `context/`, `design/*.md`, `design/ux-writing/`, `design/design-system/`, `design/_shared/`, `qa/*.md`, `planning/*.md`, README, CLAUDE.md gốc) chỉ được quét mã có tiền tố `<F số>/`.
- `build-code-index.py` in số mã, số token mỗi loại; exit code khác 0 khi dải số bị hổng, cấu trúc SRS sai (ví dụ bước luồng chính không liên tục) hoặc có mã, token được nhắc mà không có định nghĩa (in rõ mã và nơi nhắc).
- `check-prototype.py` exit code khác 0 khi có lỗi (cảnh báo không tính); prototype chỉ sang Review khi exit 0.
- `check-prototype.py` đọc mã nguồn, không chạy trang: không kiểm câu MSG hiện đúng nhánh, transition đúng spec, logic nằm trong script của màn, thẩm mỹ. Danh sách đầy đủ ở mục Automated Check của quy ước prototype.
- Không sửa tay file trong `_generated/`; muốn đổi thì sửa nguồn rồi chạy lại.
