# Rules by Stage

Rule bắt buộc dùng design system ở từng khâu của flow design. Mỗi rule kiểm được; cột Script ghi rule nào `scripts/check-prototype.py` cần kiểm.

## Glossary

| Term | Nghĩa |
|---|---|
| Component Index | Bảng component trong `README.md` cùng thư mục; danh sách duy nhất các component được dùng. |
| nền | Design system nền, hiện là Material 3, nằm ở `base/material-3/`. |
| tên trung lập | Token `--ds-*`, class `ds-*`, thuộc tính `data-ds`; không chứa `md`, `m3`, `material`. |
| giá trị trực tiếp | Màu (`#…`, `rgb(`, `hsl(`, tên màu), cỡ chữ (`font-size`, `font:` có số), bo góc (`border-radius` có số) viết thẳng thay vì token. |

## Research Component

Chỉ chạy khi component chưa có trong Component Index và nền cũng không có.

| Rule | Đạt khi | Script |
|---|---|---|
| Tra Component Index, rồi nền, trước khi research | Thư mục `<component>/research/` chỉ có ở component custom (cột Nguồn = custom) | Có: component nguồn "nền" mà có `research/` → cảnh báo |
| Component list của tính năng dùng tên trong Component Index | Mọi tên trong `features/<ID>/research/component-list-*.md` có trong Component Index, hoặc ghi "mới" | Không |

## Flow

| Rule | Đạt khi | Script |
|---|---|---|
| Mỗi màn trong flow ghi component chính bằng tên Component Index | Không có tên component ngoài Index | Không |
| Component chưa có thì ghi là việc phải làm trước khi spec prototype | Có dòng trong Open Questions hoặc kế hoạch | Không |

## Prototype Spec

| Rule | Đạt khi | Script |
|---|---|---|
| Spec bước có mục `## Components`: component · variant · state, tên lấy từ Component Index | Mục tồn tại; mọi tên có trong Index | Có |
| Component chưa có trong Index thì phải có `design-system/<component>/spec.md` trước khi dựng | Không có tên "mới" khi spec chuyển sang dựng | Có |
| Không có chữ `md`, `m3`, `material` trong tên component, token, class trong spec | grep sạch | Có |

## Build Prototype

| Rule | Đạt khi | Script |
|---|---|---|
| Màn nạp `tokens/tokens.css` và CSS của component nó dùng | Có thẻ `<link>` tương ứng | Có |
| Không giá trị trực tiếp trong `screens/*.html`, `assets/*.css`, `assets/*.js` (trừ khối công cụ prototype ngoài khung, đánh dấu `data-tool`/`data-chrome` hoặc class `proto-*`, `t-*`, `src-*`) | grep không ra | Có |
| Mọi `data-ds` và class `ds-<block>` có folder trong Component Index | Không có tên lạ | Có |
| Mọi `var(--ds-*)` đã khai trong `tokens/tokens.css` | Không có token lạ | Có |
| Màn không chứa tên riêng của nền: `--md-`, `data-m3`, class `md-` | grep không ra | Có |

## Review

| Rule | Đạt khi | Script |
|---|---|---|
| Đối chiếu từng state của component trên màn với bảng States trong spec component | Mỗi phát hiện lệch có một hàng trong `review/<step-slug>-review.md` | Không |
| Script ở khâu Build exit 0 trước khi review | Có file coverage mới, không lỗi | Có |

## Handoff

| Rule | Đạt khi | Script |
|---|---|---|
| Tài liệu bàn giao gọi component bằng tên Component Index + variant + state | Không có tên tự đặt | Không |
| Mỗi màn bàn giao liệt kê component đang dùng và link `spec.md` | Đủ link, link không chết | Có (kiểm link) |
