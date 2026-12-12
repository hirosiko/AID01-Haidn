# Prototype Conventions

> **Đọc file này khi** viết spec hoặc dựng, review prototype của bất kỳ tính năng nào. Áp dụng cho mọi `design/features/<ID>/prototype/`. Nghiệp vụ lấy từ SRS, PRD của tính năng; luật mã ở `context/glossary.md` mục Code Rules.

## Glossary

- **Bước:** một chặng của flow tính năng; mỗi bước có một spec và dựng riêng.
- **Spec bước:** file `prototype/specs/<step-slug>.md`, kế hoạch dựng một bước; được duyệt trước khi dựng.
- **State:** một biến thể hiển thị của màn (kể cả sheet, dialog, toast, loading, lỗi, rỗng); mỗi state có một State ID.
- **State ID:** tên máy đọc của state, dạng `scr-<NN>/<slug>`, ví dụ `scr-05/ready`; màn chưa làm dùng `stub/scr-<NN>`.
- **Scenario:** bộ dữ liệu mẫu và kết quả API giả lập đưa màn tới một state.
- **Stub:** màn của bước khác hoặc ngoài phạm vi, chỉ hiện tên màn và chữ "Chưa làm".
- **Step slug:** tên máy đọc của bước, kebab-case, ví dụ `cart-checkout`; dùng cho tên spec, data, logic, test và thuộc tính `data-step`.
- **Nguồn:** mã trong SRS, PRD giải thích vì sao phần tử hay hành vi tồn tại; gắn bằng thuộc tính `data-src`.
- **Token nguồn:** một mục trong `data-src` (mã, phần tử của màn, bước use case, state mục 4).
- **Prototype OS:** hệ tooling của khâu prototype: prototype viewer, quy ước này, script kiểm, skill `build-prototype`; thư mục `design/_shared/prototype-os/`, version ghi ở `CHANGELOG.md` trong đó.
- **Prototype viewer:** trang xem prototype của Prototype OS, dùng chung cho mọi tính năng; vẽ device frame, bộ chuyển state và scenario, công cụ giả lập, chế độ Xem nguồn. Màn không chứa gì của viewer.
- **Viewer contract:** giao kèo nhỏ giữa màn và viewer (mục Viewer Contract); viewer nào theo giao kèo này cũng xem được màn.
- **Công cụ giả lập:** nút, ô chọn tạo sự kiện ngoài app (mất mạng, sự kiện máy chủ); màn khai báo bằng dữ liệu, viewer vẽ.
- **Chế độ Xem nguồn:** lớp phủ bật/tắt của viewer, hiện badge mã trên phần tử có nguồn.
- **Code index:** `planning/_generated/code-index/<ID>.json`, do `scripts/build-code-index.py` sinh.
- **Design system:** token `--ds-*` và component `ds-*` dùng chung ở `design/design-system/`; danh sách component là Component Index trong `design/design-system/README.md`.

## Folder Structure

Mỗi tính năng một thư mục `design/features/<ID>/prototype/`; thứ dùng chung mọi tính năng để ở `design/_shared/`.

| Đường dẫn | Chứa gì |
|---|---|
| `prototype/index.html` | Mục lục flow: các bước, các màn, state của từng màn, đường đi giữa các màn. Mỗi state là một link `screens/scr-<NN>-<slug>.html#state=<State ID>` có thuộc tính `data-state="<State ID>"`. Trang nạp `_shared/prototype-os/index-links.js` ở cuối `<body>`: bấm link là mở đúng màn ở đúng state trong viewer |
| `prototype/screens/scr-<NN>-<slug>.html` | Một màn một file; slug là tên màn tiếng Anh kebab-case. Stub cũng là một file ở đây |
| `prototype/assets/` | Runtime của màn, dùng chung mọi bước, không chứa nghiệp vụ của bước nào: `app.css` (khung màn, stub, component chưa chuyển sang `ds-*`), `app.js` (điều hướng, state, scenario, phiên, câu MSG, công cụ giả lập, sự kiện `P.on`), `bridge.js` (Viewer Contract phía màn) |
| `prototype/assets/logic/` | `common.js` (tiền, giờ, so khớp không dấu) và `<step-slug>.js` (công thức, ngưỡng của bước, nối vào `window.ProtoLogic`); không DOM, chạy được trong trình duyệt và Node |
| `prototype/data/<step-slug>.js` | Dữ liệu mẫu và scenario của bước, gán vào `window.PROTO_DATA["<step-slug>"]`; không ghi mã nghiệp vụ trong file này (`check-prototype.py` báo lỗi nếu có) |
| `prototype/specs/<step-slug>.md` | Spec từng bước, viết trước khi dựng |
| `prototype/tests/<step-slug>.test.js` | Case kiểm logic của bước so với mục Logic & Rules của spec; cú pháp ở đầu `scripts/run-logic-tests.js` |
| `review/_generated/<step-slug>-coverage.md` | Do `scripts/check-prototype.py` sinh; không sửa tay |
| `review/<step-slug>-review.md` | Kết quả review của người (mục Review) |

- Tạo thư mục khi bắt đầu làm, không tạo rỗng trước.
- Mỗi màn khai báo bước sở hữu nó: `<body data-step="<step-slug>">` (stub mang bước đã tạo ra nó); màn nạp `assets/logic/common.js`, logic và data của bước mình (thêm của bước khác nếu cần dùng), rồi `assets/app.js`, `assets/bridge.js`.
- Thân màn chỉ có `<div class="screen" id="app"></div>`; script của màn vẽ vào đó và gọi `P.init({ title, scenarios, onHash })` một lần, `P.rendered()` sau mỗi lần vẽ lại.
- Một màn chứa state của nhiều bước thì liệt kê mọi slug, slug của bước dựng màn đứng đầu: `<body data-step="order-tracking cancel-rate-report">`. Script của màn đọc data, logic theo slug đầu; phần của bước sau nằm ở file riêng của bước đó (`assets/<step-slug>.js`, `.css`) do màn nạp, và đăng ký state bằng `P.registerStates({…})`.
- `index.html`: mỗi bước một thẻ trong "Các bước của flow" và một `<section class="step-section" id="<step-slug>">` chứa sơ đồ, danh sách state, tài liệu của bước.
- Trạng thái khâu Prototype, Review ghi ở bảng Progress của `planning/features.md`; dựng xong màn nào thì tick cột Prototype của màn đó trong screen inventory `planning/<ID>.md`.

## Tech

Prototype là HTML/CSS/JS thuần, mở được bằng double-click.

- Chạy qua `file://`: không build, không CDN, không font hay ảnh từ mạng, không `fetch`; mọi dữ liệu nạp bằng thẻ `<script src>` tương đối.
- Màn dựng độc lập với viewer: mở trực tiếp file màn (`file://` hoặc http) vẫn chạy đủ state và transition; màn chiếm trọn viewport, rộng tối đa 440 px, căn giữa. Trong `screens/`, `assets/` không có markup, class, CSS hay đường dẫn của viewer (`check-prototype.py` báo lỗi).
- Device frame iPhone 18 Pro Max do viewer vẽ: viewport 440 × 956 CSS px (giả định theo dòng Pro Max 6,9"), safe area trên 62 px, dưới 34 px; có bo góc, Dynamic Island, status bar, home indicator. Màn nằm trong iframe của frame. Cửa sổ thấp hơn frame thì viewer thu cả frame bằng `transform: scale` cho vừa chiều cao, không cắt.
- Màn chừa safe area bằng `--ds-size-safe-area-top`, `--ds-size-safe-area-bottom`: mặc định lấy của thiết bị (0 khi mở trực tiếp trên máy tính), viewer gán 62 và 34 px. `P.statusBar()` trả về khoảng trống cao bằng safe area trên, mang `data-chrome`, không gắn `data-src`.
- Mọi vùng cuộn trong màn ẩn scrollbar, vẫn cuộn được. Bottom sheet, dialog, snackbar nằm trong màn.
- Thanh công cụ (Xem nguồn, bảng chuyển state, scenario, công cụ giả lập, nhật ký) và panel nguồn là của viewer, nằm ngoài frame; UI của viewer không dùng token hay component của sản phẩm.
- Visual chỉ dùng design system: màn nạp `design/design-system/tokens/tokens.css` (đường dẫn tương đối) trước `assets/app.css`, rồi CSS của component nó dùng; chỉ dùng token `--ds-*`, không viết màu, cỡ chữ, bo góc trực tiếp.
- Phần tử là component gắn `data-ds="<folder>"` theo Component Index (nhiều component cách nhau dấu cách); không dùng tên riêng của nền (`--md-`, `data-m3`, class `md-`). Rule bắt buộc theo khâu: `design/design-system/rules-by-stage.md`.
- Quán, món, giá, ảnh món, ảnh bìa quán lấy từ thư viện data mẫu `design/_shared/sample-data/`: màn nạp `sample-data.js` (đường dẫn tương đối) trước `assets/app.js`, đọc qua `P.sd`; `data/<step-slug>.js` chỉ giữ trường riêng của bước và trỏ id của thư viện. Đường dẫn ảnh đọc từ data, không viết cứng tên file; ảnh vẽ bằng `P.imgTag` (phủ kín khung, `object-fit: cover`), món không có ảnh giữ ô chữ cái.
- Bản đồ, ảnh minh hoạ khác (ảnh giao hàng, ảnh đánh giá mẫu) là ảnh tĩnh lưu trong `prototype/assets/`.
- Thời gian giả lập: đồng hồ cố định trong `data/*.js` để giờ dự kiến tái lập được.

## Prototype Rules

Mỗi luật kiểm được bằng mắt hoặc bằng script.

- Nút, link, phần tử chạm được nào cũng có phản hồi; không có phần tử bấm mà không xảy ra gì.
- Màn hoặc nhánh chưa làm mở stub ghi rõ "Chưa làm" và nút quay lại; không để link chết.
- Mỗi state trong spec tới được bằng thao tác trong màn, bằng URL `#state=<State ID>`, hoặc bằng bảng chuyển state của viewer.
- Câu chữ của thông báo (MSG) lấy nguyên văn SRS mục 9; biến `{…}` thay bằng dữ liệu mẫu, phần `{Nếu …: …}` hiện đúng nhánh của scenario. Không viết lại câu.
- Câu chữ khác (nhãn, placeholder) lấy nguyên văn từ SRS, PRD khi có. Không có trong tài liệu thì dùng câu tạm, gắn `data-src="none"` và `data-note` nói lý do; spec phải liệt kê câu tạm này ở Open Questions.
- Không thêm phần tử, rule, state không có trong spec. Thấy cần thì sửa spec và xin duyệt trước.

## Traceability

Mọi phần tử, hành vi có nguồn nghiệp vụ gắn `data-src`; người xem bật chế độ Xem nguồn để thấy mã và mở nguyên văn.

### Cú pháp `data-src`

Giá trị là danh sách token nguồn cách nhau bằng dấu cách, viết mã trần (file nằm trong thư mục tính năng). Ví dụ: `data-src="BR-12 MSG-08 SCR-06#7"`.

| Token | Nghĩa | Định nghĩa ở SRS |
|---|---|---|
| `BR-NN`, `MSG-NN`, `UC-NN`, `SCR-NN` | Mã nghiệp vụ | Mục 3, 9, 5, 7 |
| `SCR-NN#N` | Phần tử số N của màn: hàng có cột `#` = N trong bảng mô tả màn `### SCR-NN` | Mục 7 |
| `UC-NN#BN`, `UC-NN#AN`, `UC-NN#EN` | Bước N của luồng chính (B), mã luồng thay thế (A1…), luồng lỗi (E1…) của use case | Mục 5 |
| `S<mục>:<TÊN_STATE>` | State trong bảng state của một mục 4.x, ví dụ `S4.2:SAN_SANG` | Mục 4 |
| `PRD:US<n.m>/AC<NN>`, `PRD:UC<n>/AC<NN>` | Acceptance criteria trong PRD; dạng `UC<n>` dùng cho nhóm AC không có user story | PRD mục 7 |
| `none` | Prototype tự thêm, không có nguồn; bắt buộc kèm `data-note="<lý do>"` | – |

- Gắn ở phần tử nhỏ nhất mang nghĩa: dòng phí gắn mã của dòng đó, không gắn cả bảng.
- Hành vi không có phần tử riêng (chuyển màn, gọi API) gắn vào phần tử kích hoạt nó.
- Câu chữ tạm và giả định của spec gắn `data-src="none"` kèm `data-note="Giả định, xem Open Questions của spec"`.
- Viết `data-src` nguyên văn trong chuỗi mở thẻ (kể cả khi thẻ dựng bằng chuỗi JS), để script quét được.
- Phần tử gắn `MSG-NN` dựng câu lúc chạy bằng `P.msg("MSG-NN", biến, nhánh)` từ code index và mang thêm `data-msg="MSG-NN"`; không chép tay câu MSG vào prototype.
- Công cụ giả lập (nút giả lập mạng, sự kiện máy chủ) không phải phần tử của màn: màn khai báo bằng `P.tools` (mục Viewer Contract), không viết HTML cho chúng.

### Chế độ Xem nguồn

Nút "Xem nguồn" ở thanh công cụ của viewer, bật/tắt cho mọi màn; trạng thái giữ khi chuyển màn. Viewer vẽ viền và chấm trên lớp phủ của frame từ vị trí phần tử do màn báo; màn không vẽ gì.

- Bật: mỗi phần tử có `data-src` có viền mảnh và một badge là chấm đánh số ở góc trên phải, không che chữ; chấm chạm nhau thì tự dịch sang trái hoặc xuống. Phần tử `data-src="none"` viền đứt và chấm màu cam, để người xem thấy chỗ prototype tự thêm.
- Rê chuột vào chấm: tô đậm phần tử và mở panel bên phải khung; bấm chấm: ghim panel. Panel mỗi token một khối: mã, loại, file + số dòng định nghĩa, nguyên văn dòng định nghĩa. Với `none`: hiện `data-note`.
- Khi bật, panel luôn giữ chỗ bên phải khung để mở panel không làm khung xê dịch.
- Panel đọc từ code index; token không có trong code index thì panel ghi "Không tìm thấy trong code index" bằng chữ đỏ.

### Nạp code index qua `file://`

Trình duyệt chặn `fetch` file JSON khi mở bằng `file://`, nên code index cần thêm bản `.js`.

- `scripts/build-code-index.py` sinh `planning/_generated/code-index/<ID>.js`: `window.CODE_INDEX["<ID>"] = <cùng dữ liệu JSON>`, gồm nguyên văn đầy đủ, tên mục, file, dòng của mọi mã và token chi tiết.
- Màn nạp bằng `<script src="../../../../../planning/_generated/code-index/<ID>.js">` (từ `prototype/screens/`) để dựng câu MSG; viewer tự nạp bản `.js` của tính năng đang xem cho panel nguồn. Đường dẫn vẫn nằm trong thư mục dự án.
- Chưa có bản `.js` thì chế độ Xem nguồn vẫn hiện badge, panel ghi "Chưa có code index dạng .js".

## State Model

State của màn điều khiển bằng URL, để người xem, viewer và script tới thẳng một state.

- URL: `screens/scr-<NN>-<slug>.html#state=<State ID>` (nhận cả `?state=`); thêm `&scenario=<tên>` để chọn scenario. Mở không có `state` thì vào state mặc định của màn.
- Mỗi màn khai báo danh sách state trong thẻ `<body data-states="<State ID> <State ID> …">`; bảng chuyển state của viewer sinh từ danh sách này. Mỗi State ID có cách vào trong script của màn (khoá trong object `STATES` hoặc `P.setState`) hoặc trong file `.js` màn nạp (khoá của `P.registerStates({…})`).
- Vào một state (đổi URL hash hoặc chọn trong bảng của viewer) thì màn nạp scenario tương ứng (spec mục Sample Data) rồi tự vẽ lại; thao tác trong màn sau đó chạy như thật trên dữ liệu đó.
- Thông báo dạng toast, dialog, sheet là state riêng của màn đang hiện nó.
- Link sang màn của bước khác trỏ tên file, không kèm `#state=stub/…` (tham số khác như `#item=…` vẫn được): stub thay bằng màn thật thì link không gãy, màn mở ở state mặc định.
- Chuyển màn bằng `P.goForward(href)` khi màn đích có nút back về màn này; màn đích back bằng `P.go(P.backTarget("<file mặc định>"))`. Đích back lưu tên file trong phiên (`sessionStorage`, một phiên cho cả flow của tính năng).

## Viewer Contract

Màn và viewer chỉ biết nhau qua giao kèo dưới đây; thay viewer khác thì không sửa màn.

- Viewer nằm ở `design/_shared/prototype-os/` (`viewer.html`, `viewer.css`, `viewer.js`, `index-links.js`), dùng chung mọi tính năng; không chép, không sửa cho riêng một tính năng. Sửa viewer thì tăng version và thêm một mục vào `CHANGELOG.md` cùng thư mục; version hiện ở thanh công cụ.
- URL của viewer: `viewer.html#feature=<ID>&screen=<file màn>&state=<State ID>&scenario=<tên>`; thêm `&src=1` để bật Xem nguồn. Viewer nạp `features/<ID>/prototype/screens/<file màn>` vào iframe, chuyển nguyên các tham số còn lại cho màn.
- Viewer không đọc DOM của màn; hai bên trao đổi bằng `postMessage`, nên chạy được cả khi mở bằng `file://`.
- Phía màn, giao kèo cài sẵn trong `assets/bridge.js`: file này nghe sự kiện của `app.js` (`P.on`) và chỉ chạy khi màn nằm trong iframe của một viewer. Script của màn không gọi `bridge.js`.

| Màn khai báo | Bằng gì |
|---|---|
| Bước, danh sách state | `<body data-step data-states>` |
| Tên màn, danh sách scenario | `P.init({ title, scenarios, onHash })` |
| State và scenario đang hiện | `P.setState("<State ID>")`, `P.setScenario("<tên>")`; URL hash của màn |
| Nguồn, component, ghi chú của phần tử | `data-src`, `data-ds`, `data-note` trên phần tử |
| Công cụ giả lập | `P.tools("<khoá nhóm>", { title, items })`; item là `{ note }`, `{ id, label, run, disabled, tone: "warn" }` hoặc `{ id, label, options: [{ value, label }], value, run }`. Gọi lại cùng khoá để cập nhật |
| Nhật ký | `P.log("<dòng>")` |
| Màn vừa vẽ lại | `P.rendered()` |

Viewer truyền môi trường cho màn qua thuộc tính `name` của iframe, dạng JSON `{"protoViewer":1,"safeTop":62,"safeBottom":34}`; màn đọc `window.name` khi nạp và gán safe area trước lần vẽ đầu.

Message có dạng `{ proto: 1, type, … }`:

| Chiều | `type` | Nội dung | Khi nào |
|---|---|---|---|
| Màn → viewer | `ready` | `feature`, `steps`, `file`, `title`, `states`, `scenarios`, `state`, `scenario`, `clock`, `tools` | Màn gọi `P.init`; trả lời `hello` |
| Màn → viewer | `state` | `state`, `scenario`, `params` (URL hash của màn) | Mỗi lần `P.setState` |
| Màn → viewer | `tools` | `groups`: các nhóm công cụ giả lập, không kèm hàm `run` | Mỗi lần `P.tools` |
| Màn → viewer | `log` | `line` | Mỗi lần `P.log` |
| Màn → viewer | `sources` | `items`: mỗi phần tử `[data-src]` đang thấy gồm `src`, `note`, `ds`, `label`, `x`, `y`, `w`, `h` (CSS px theo viewport của màn) | Khi viewer đã bật nguồn: sau `P.rendered`, khi cuộn, đổi cỡ, hết animation |
| Viewer → màn | `hello` | – | Iframe nạp xong |
| Viewer → màn | `goto` | `state` và/hoặc `scenario` | Người xem chọn state, scenario; màn đổi URL hash của chính nó |
| Viewer → màn | `sources` | `on`: true/false | Bật, tắt Xem nguồn |
| Viewer → màn | `tool` | `id`, `value` | Người xem bấm một công cụ giả lập; màn chạy `P.runTool(id, value)` |

- Mở màn trực tiếp, không có viewer: vào state bằng URL hash; chạy công cụ giả lập bằng `P.runTool("<id>")` trong console.
- Màn chuyển sang màn khác bằng `location.href` trong iframe; màn mới gửi `ready`, viewer tự cập nhật URL và bảng state.

## Spec Format

Spec bước có đủ 9 mục theo đúng heading tiếng Anh dưới đây, để `check-prototype.py` đọc được.

| Heading | Bắt buộc có |
|---|---|
| `## Scope` | Màn, điểm vào/ra, stub, những gì không làm |
| `## Screens & States` | Mỗi màn một bảng, cột đầu `State ID` (trong backtick) |
| `## Elements` | Mỗi màn một bảng theo số `#` của SRS mục 7, kèm phần tử không đánh số |
| `## Transitions` | Bảng Từ → Hành động → Điều kiện → Tới → Nguồn, và một sơ đồ Mermaid |
| `## Logic & Rules` | Công thức, ngưỡng, thứ tự kiểm tra, xử lý lỗi API, mỗi dòng kèm mã |
| `## Sample Data` | Dữ liệu mẫu và bảng scenario → State ID |
| `## Research Applied` | Ý research áp vào phần tử nào; ý không áp và lý do |
| `## Coverage Checklist` | Bảng cột đầu `Mã` (mã trần hoặc token nguồn trong backtick): mọi mã bước này phải thể hiện |
| `## Open Questions` | Trỏ tới `decisions/open-questions/<ID>.md`, kèm giả định đề xuất dùng tạm |

- Mọi dòng nghiệp vụ trong spec có mã nguồn; giả định ghi rõ chữ "Giả định".
- Glossary ngắn ở đầu spec; mỗi mục mở bằng một câu tóm tắt.

## Automated Check

`scripts/check-prototype.py <ID> <step-slug>` kiểm prototype so với spec và code index; chạy tại thư mục gốc dự án, chỉ dùng thư viện chuẩn Python 3 (test logic cần thêm Node). Quét `prototype/**/*.html` và `prototype/assets/**/*.js`; màn của bước là màn có `<step-slug>` trong `data-step`.

| Kiểm | Cách | Lỗi khi |
|---|---|---|
| Mã có định nghĩa | Mọi token trong `data-src` của `prototype/**/*.html` tra trong code index | Token không có trong code index |
| `none` có lý do | Phần tử `data-src="none"` | Thiếu `data-note` |
| Phần tử tương tác có nguồn | `a`, `button`, `input`, `textarea`, `select`, phần tử có `data-act` trong `screens/` | Thiếu `data-src` |
| State đủ | State ID trong bảng `## Screens & States` của spec so với `data-states` của màn thuộc bước và `data-state` trong `index.html`; mỗi state trong `data-states` phải là khoá cấp 1 của `var STATES = {…}`, của `P.registerStates({…})` trong file `.js` màn nạp, hoặc có `P.setState("<State ID>")` | State trong spec không có trong prototype; state của màn không nằm trong spec của bước nào màn đó liệt kê ở `data-step`; state không có cách vào; màn thiếu `data-step`. `stub/scr-NN` mà file đã thành màn thật của bước khác: cảnh báo, không lỗi |
| Mã được thể hiện | Mỗi dòng bảng `## Coverage Checklist` xuất hiện ít nhất một lần trong `data-src` của màn thuộc bước | Mã chưa thể hiện |
| Không link chết | Mọi `href`, `src`, `P.go`, `P.goForward`, `P.backTarget` tương đối trỏ tới file có thật; `#state=` trỏ tới State ID có thật | File hoặc state không tồn tại |
| Không tài nguyên ngoài | Tìm `http://`, `https://`, `//` trong `href`, `src`, `url(`, `@import`, `fetch(` | Có tham chiếu ra mạng |
| Câu chữ MSG nguyên văn | Phần tử gắn `MSG-NN` có `data-msg` và câu dựng bằng `P.msg` từ code index (SRS mục 9); phần cố định của câu không được chép tay vào file | Thiếu `data-msg`, không dùng `P.msg`, hoặc chép tay câu |
| Dữ liệu không chứa mã | `prototype/data/*.js` | Có mã nghiệp vụ hoặc token |
| Code index `.js` khớp `.json` | Đọc dữ liệu trong `<ID>.js`, so với `<ID>.json` | Thiếu `.js` hoặc khác `.json` |
| Dùng design system | `data-ds` so với Component Index; `var(--ds-*)` so với `tokens/tokens.css`; màn nạp `tokens.css` trước `app.css`; tìm `--md-`, `data-m3`, class `md-` trong màn, CSS, JS; tìm `M3`, `Material`, `data-m3`, `--md-` trong spec của bước | Folder không có trong Index; token chưa khai; màn không nạp hoặc nạp sau `app.css`; còn tên riêng của nền |
| Màn độc lập với viewer | Tìm `prototype-os`, `data-tool`, class `pv-*`, `proto-page`, `proto-tools`, `proto-src`, `src-layer`, `src-panel`, `src-badge`, `src-outline` trong `screens/*.html`, `assets/**/*.js`, `assets/**/*.css`; thẻ `<script src>` của màn | Còn dấu vết của viewer; màn không nạp `assets/bridge.js` |
| Logic khớp spec | Chạy `prototype/tests/<step-slug>.test.js` bằng Node (`scripts/run-logic-tests.js`); mỗi case có `code` và `spec` (con số nguyên văn), chuỗi `spec` phải nằm cùng một hàng với `code` ở mục `## Logic & Rules` | Case sai kết quả; con số không còn trong hàng của mã đó. Không có file test hoặc không có Node: cảnh báo, không lỗi |

- Sinh `design/features/<ID>/review/_generated/<step-slug>-coverage.md`: bảng Mã → Thể hiện ở (file, State ID, phần tử) / Chưa; danh sách phần tử `none` kèm lý do; danh sách component chưa có spec (folder trong `data-ds` chưa có `design/design-system/<folder>/spec.md`).
- Exit code khác 0 khi có lỗi ở bảng trên; cảnh báo in ra và ghi vào file coverage, không đổi exit code. Prototype chỉ chuyển sang Review khi script exit 0.
- Script không kiểm (người review hoặc verify phải kiểm):
  - Câu MSG hiện trên màn có đúng nhánh `{Nếu …}`, biến có đúng dữ liệu scenario: script chỉ kiểm có dùng `P.msg`.
  - Phần tử, nhãn nút, scenario dựng lúc chạy: script đọc mã nguồn, không chạy trang; phần tử chỉ thấy khi chạy (trong chuỗi ghép phức tạp) có thể lọt.
  - Màn có thực sự vào đúng state, transition có đúng spec: script chỉ kiểm state có cách vào.
  - Màn có chạy trong viewer và khi mở trực tiếp: script không chạy trang, không quét `design/_shared/prototype-os/`.
  - Logic nằm trong script của màn (thứ tự kiểm state, timer, bỏ chọn tiền mặt…): test logic chỉ phủ hàm trong `assets/logic/`.
  - Case test chỉ đúng khi `expect` được tính tay từ spec, không chép từ kết quả code.
  - Thẩm mỹ, đúng spec component của design system, chồng lấn trên màn.
- Trước khi chạy: `python3 scripts/build-code-index.py` để code index mới nhất.

## Review

Review là bước người kiểm prototype so với spec và nghiệp vụ, sau khi script đã exit 0.

| Ai | Kiểm gì |
|---|---|
| Designer (người không dựng bước đó) | Đi hết Transitions của spec trong viewer; mọi state tới được; component đúng spec trong design system; câu tạm và `none` khớp Open Questions |
| BA | Bật Xem nguồn, đối chiếu từng badge với nguyên văn; nghiệp vụ, câu chữ MSG; trả lời Open Questions của spec |
| PO | Flow có đạt mục tiêu bước trong PRD; chốt giả định ảnh hưởng trải nghiệm |

- Kết quả ghi `review/<step-slug>-review.md`: mỗi phát hiện một hàng gồm State ID hoặc phần tử, mã liên quan, vấn đề, người sửa, trạng thái (mở / đã sửa).
- Phát hiện là thiếu, mâu thuẫn nghiệp vụ thì thêm vào `decisions/open-questions/<ID>.md`, không sửa SRS trong lúc review.
- Hết phát hiện mở thì cập nhật ô Review trong `planning/features.md`.
