---
name: build-prototype
description: Viết spec rồi dựng prototype HTML bấm được cho một bước của một tính năng (ví dụ F001 Bước 3 Theo dõi đơn), có truy nguồn data-src, đủ state, scenario, kiểm bằng script và verify độc lập, lưu vào design/features/<ID>/prototype/. Dùng khi được nhờ "dựng prototype", "làm prototype bước N", "viết spec prototype" cho một tính năng.
---

# Build prototype

Kết quả: `prototype/specs/<step-slug>.md` đã duyệt, màn trong `prototype/screens/`, `data/<step-slug>.js`, `assets/logic/<step-slug>.js`, `tests/<step-slug>.test.js`, section của bước trong `prototype/index.html`; script exit 0; báo cáo verify độc lập. Mọi quy ước (thư mục, `data-src`, State ID, Xem nguồn, spec format, script) ở `design/_shared/prototype-conventions.md`: đọc hết trước bước 2, không lặp lại ở đây.

## 1. Check inputs

Thiếu đầu vào thì dừng và báo người giao việc; không tự làm thay khâu trước.

- Feature ID (tra `planning/features.md`) và bước (số + tên trong PRD mục 6, mã SCR trong screen inventory `planning/<ID>.md`).
- `design/features/<ID>/flow.md` có bước đó.
- Research của bước: `research/<topic>/README.md` (mục Worth Learning, Things to Avoid) và `research/component-list-<topic>.md`. Chưa có thì đề xuất chạy skill `flow-research` trước.
- Đặt `<step-slug>` tiếng Anh kebab-case theo việc người dùng làm (trùng `<topic>` của research nếu cùng phạm vi).

## 2. Write the spec, then STOP

- Viết `prototype/specs/<step-slug>.md` đủ 9 mục của Spec Format; dòng 3 ghi "Trạng thái: chờ duyệt".
- Nguồn: SRS mục 3, 4, 5, 7, 8.2, 9 và PRD mục 6, 7 của tính năng; mỗi dòng nghiệp vụ có mã.
- State: mọi state SRS mục 4 của các màn, mọi luồng A/E của use case, mọi MSG của màn; thêm state SRS thiếu (loading, lỗi API, rỗng) thì ghi "Giả định".
- Logic & Rules: mỗi con số một hàng bảng, cùng hàng với mã (test logic ở bước 3 trích nguyên văn con số này).
- Coverage Checklist: mã từ screen inventory của các màn + token chi tiết (`SCR-NN#N`, `UC-NN#Bn/An/En`, `S4.x:STATE`).
- Chỗ SRS thiếu, mâu thuẫn, câu tạm: thêm hoặc mở rộng dòng ở `decisions/open-questions/<ID>.md`, trỏ ở mục Open Questions của spec kèm giả định đề xuất.
- **Dừng, gửi spec cho người giao việc, chờ duyệt.** Không dựng khi chưa có câu duyệt rõ. Duyệt xong: dòng 3 thành "Trạng thái: đã duyệt <yyyy-mm-dd>" (không ghi tên người).

## 3. Build

- Màn mới: copy cấu trúc một màn đã có (thân chỉ có `<div class="screen" id="app"></div>`, thứ tự `<script>` gồm `assets/app.js` rồi `assets/bridge.js`), `<body data-step="<step-slug>" data-states="…">`, object `var STATES = {…}` có đủ khoá; gọi `P.init({ title, scenarios, onHash })` một lần, `P.rendered()` sau mỗi lần vẽ.
- Màn dựng độc lập với prototype viewer (`design/_shared/prototype-os/`): không viết device frame, thanh công cụ, panel nguồn hay class của viewer trong màn; công cụ giả lập (mất mạng, sự kiện máy chủ) khai báo bằng `P.tools`. Giao kèo: mục Viewer Contract của `prototype-conventions.md`. Không sửa viewer cho riêng một tính năng.
- Stub của bước này bị thay bằng màn thật: giữ tên file, đổi `data-step`, state mới; link từ bước khác trỏ tên file nên không gãy.
- Dữ liệu mẫu, scenario: `data/<step-slug>.js` (không mã nghiệp vụ); công thức: `assets/logic/<step-slug>.js`; mỗi ngưỡng trong Logic & Rules có ít nhất một case trong `tests/<step-slug>.test.js`, `expect` tính tay từ spec.
- Component, token: chỉ dùng design system theo `design/design-system/rules-by-stage.md` (mục Prototype Spec, Build Prototype). Spec bước gọi component bằng tên Component Index; màn nạp `design/design-system/tokens/tokens.css` trước `assets/app.css` và CSS của component dùng; phần tử gắn `data-ds="<folder>"`; không màu, cỡ chữ, bo góc trực tiếp; không `--md-`, `data-m3`, chữ M3/Material.
- Câu MSG chỉ qua `P.msg`; câu không có trong tài liệu gắn `data-src="none"` + `data-note`.
- Thêm thẻ bước và `<section id="<step-slug>">` vào `prototype/index.html`; mỗi state một link `data-state` trỏ thẳng `screens/<file>#state=…` (script `index-links.js` của viewer tự đổi sang link mở trong viewer).

## 4. Run scripts

```bash
python3 scripts/build-code-index.py
python3 scripts/check-prototype.py <ID> <step-slug>
```

Cả hai phải exit 0; đọc cả cảnh báo (`[CẢNH BÁO]`). Sửa prototype hoặc spec, không sửa script cho qua.

## 5. Click through in a browser

Tự mở trình duyệt (qua `file://` hoặc server tĩnh ở thư mục gốc dự án), vào từ `prototype/index.html` để màn mở trong viewer, bấm luồng chính và mỗi nhánh lỗi chính của bảng Transitions; bật Xem nguồn, rê vài chấm. Kiểm: không lỗi console, chấm nguồn không che chữ, back về đúng màn, state trên thanh công cụ của viewer khớp màn. Mở thêm một màn trực tiếp (`screens/<file>#state=…`, không qua viewer): màn vẫn vào đúng state.

## 6. Independent verify

Giao một agent khác (không phải agent đã dựng) kiểm, chỉ đọc file, báo cáo ĐẠT / KHÔNG ĐẠT kèm lỗi theo mức nặng, vừa, nhẹ. Đưa agent danh sách sau:

- Nghiệp vụ: tự tính lại tay ít nhất 5 con số trên màn (tạm tính, phí, tổng, ngưỡng) từ SRS, so với màn; không tin số trong spec hay code.
- Câu MSG: so nguyên văn với SRS mục 9 trên màn đang chạy, đúng nhánh `{Nếu …}`, biến đúng dữ liệu scenario.
- `data-src`: lấy mẫu ít nhất 15 phần tử, mở nguyên văn mã trong SRS/PRD, mã có thật sự giải thích phần tử không (đúng bước use case, đúng số `#`).
- `none`: mỗi phần tử `none` có thật không có nguồn (tìm trong SRS, PRD); có nguồn thì phải gắn mã. Mỗi `none` khớp một dòng Open Questions.
- State, transition: mỗi state tới được trong khung; đi hết bảng Transitions; nhánh lỗi API có scenario.
- Hiển thị theo state: phần tử không còn nghĩa (phí, tổng, banner) có ẩn đúng; thông báo có tắt đúng lúc.
- Script: mutation test, ví dụ thêm state chỉ có `case "…":`, đổi một ngưỡng trong logic, đổi một con số trong spec, sửa bản code index `.js`; mỗi lần `check-prototype.py` phải báo lỗi; khôi phục và chạy lại exit 0.
- Đối chiếu spec ↔ prototype: không có phần tử, rule, state ngoài spec.

Sửa lỗi verify, chạy lại bước 4, 5; lỗi nặng thì verify lại.

## 7. Update tracking

- Screen inventory `planning/<ID>.md`: tick cột Prototype các màn đã dựng, link tới file màn.
- `planning/features.md`: ô Prototype của tính năng ("đang làm" khi còn bước chưa dựng, "xong" khi đủ); thêm link spec, coverage của bước vào cột design.
- `design/features/<ID>/CLAUDE.md`: thêm spec của bước vào câu "Spec đã có".
- Báo cáo: màn, số state, output thật của 2 script, Open Questions mới, phần chưa kiểm.
