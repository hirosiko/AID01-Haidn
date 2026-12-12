# Quy ước chung cho research flow và component

File này không phải skill; `flow-research` và `component-research` trỏ tới đây. Đường dẫn tính từ gốc dự án; lệnh chạy tại gốc dự án.

## Where Research Lives

Mỗi lượt research là một thư mục chủ đề; flow thuộc tính năng, component dùng chung.

| Loại | Thư mục lượt research | Mục lục |
|---|---|---|
| Flow | `design/features/<ID>/research/<topic>/` | `design/features/<ID>/research/README.md` |
| Component | `design/design-system/<component>/research/<topic>/` | `design/design-system/<component>/research/README.md` |

- `<topic>`, `<component>`: tiếng Anh kebab-case (ví dụ `cart-checkout`, `button`). Tên component theo tên M3 khi có.
- Mỗi thư mục lượt research có đúng 4 thứ:
  - `README.md`: phân tích (người và AI cùng đọc). Cấu trúc ở skill tương ứng.
  - `data.js`: data ảnh, dạng `window.RESEARCH_DATA = {...};` (schema ở đầu `design/_shared/research-viewer/viewer.js`).
  - `index.html`: copy nguyên `design/_shared/research-viewer/template.html`, không sửa.
  - `shots/`: ảnh đã tải về (Mobbin, component.gallery); chỉ chứa file ảnh.
- Không đụng thư mục research của component khác khi không được giao.

## Images

Mọi ảnh dùng trong research đều tải về `shots/`, không hotlink; link ảnh Mobbin hết hạn sau khoảng 30 ngày.

- Lấy `image_url` (độ phân giải cao) trong kết quả Mobbin, tải ngay sau khi chọn, trước khi viết data. Gom một lệnh Bash: `mkdir -p` + `curl -sL -o shots/<file>.webp "<image_url>"` cho từng ảnh + `file shots/*`.
- Tên file: `<app>-<ngữ cảnh>[-NN].<đuôi>`, kebab-case, app đứng đầu. Màn trong flow: `burger-king-cart-01.webp`; màn lẻ: `glovo-fees.webp`; ví dụ design system: `<design-system>-<tên component>.webp` (`spectrum-action-button.webp`). `id` trong data.js = tên file bỏ đuôi.
- File không phải ảnh (HTML lỗi, 0 byte) thì tìm ảnh khác hoặc bỏ màn đó; không để ảnh chết trong data.
- Trích nguồn bằng `mobbin_url` (link trang, không hết hạn) ở field `url`; `image_url` gốc lưu ở `sourceImage` chỉ để tra lại.
- Ảnh component.gallery (`platform: "cg"`): tải về `shots/` như ảnh Mobbin; URL gốc ở `sourceImage`, `url` là link docs của design system. Chỉ dùng tham khảo nội bộ (site không có LICENSE).
- Ảnh đã có ở lượt research khác: không copy bản trùng. Cho `image` trỏ tương đối tới ảnh đó, ví dụ từ lượt component `../../../../features/F001-food-ordering/research/cart-checkout/shots/swiggy-payment-01.webp`; `id` vẫn = tên file bỏ đuôi. Chỉ được trỏ tới `shots/` của một lượt research khác trong `design/`. Trước khi xoá một lượt research, tìm lượt khác đang trỏ tới ảnh của nó (mục Removing a Research Run).
- Viết `alt` sau khi xem ảnh đã tải, không viết theo metadata hay ảnh preview: preview trong kết quả search có thể lệch thứ tự giữa các flow. Xem từng ảnh bằng tool đọc ảnh của agent (không cần công cụ ngoài). Máy có sẵn ImageMagick (`magick`) thì có thể ghép nhiều ảnh bằng `magick montage` để xem một lần; không có thì không cài, xem từng ảnh.

## Writing the Analysis

`README.md` của lượt research là chỗ duy nhất chứa phân tích; data.js chỉ chứa ảnh và mô tả ảnh.

- Dòng đầu: `> **Đọc file này khi** …` kèm nguồn, ngày lấy, link `index.html`, mục SRS đã đối chiếu.
- Có `## Glossary` ngắn ở đầu; heading tiếng Anh; mỗi mục mở bằng một câu tóm tắt; bullet ngắn; bảng cho dữ liệu nhiều thuộc tính. Nội dung tiếng Việt, thuật ngữ chuẩn giữ tiếng Anh.
- Dẫn chứng ảnh ghi dạng `App · [<id>](shots/<id>.webp)` (ảnh dùng chung: đúng đường dẫn tương đối như trong data.js). Component list (`research/component-list-*.md`) cũng ghi dẫn chứng bằng link markdown tới ảnh, ví dụ `[swiggy-payment-01](cart-checkout/shots/swiggy-payment-01.webp)`; checker kiểm mọi link ảnh này. Ghi đúng điều ảnh cho thấy; ý suy ra hoặc yêu cầu lấy từ SRS thì ghi rõ "suy đoán" hoặc nguồn SRS, không gắn tên app vào.
- Mã nghiệp vụ: trong `design/features/<ID>/` viết mã trần (`BR-NN`); trong `design/design-system/` viết kèm tính năng (`F001/BR-NN`). Mã phải có thật trong SRS.
- Chỗ nguồn không có hoặc không đọc được: `[THIẾU: …]`. Thiếu nghiệp vụ trong SRS thì ghi thêm vào `decisions/open-questions/<ID>.md`.
- Không ghi lịch sử tìm kiếm, query đã thử, phương án đã loại.

## Viewer

Một template cố định, mỗi lượt chỉ thay data.

- CSS, JS, font dùng chung ở `design/_shared/research-viewer/`; không chép CSS/JS vào trang research, không sửa viewer cho riêng một lượt.
- `index.html` nạp `data.js` bằng `<script>` (không `fetch`), nên mở bằng double-click là xem được. Đường dẫn `../../../../_shared/research-viewer/` đúng cho cả hai loại thư mục ở bảng trên.
- Link sâu tới một ảnh: `index.html#<id>`.

## Check

Chạy trước khi báo xong:

```bash
python3 .claude/skills/_shared/check-research.py --all   # hoặc <thư mục lượt research> / <component-list-*.md>
python3 scripts/build-code-index.py
du -sh <thư mục lượt research>/shots
```

- Lệnh 1 phải `OK`: đủ file; index.html giống hệt template; ảnh tồn tại và là ảnh thật (kể cả ảnh dùng chung của lượt khác); không có ảnh hotlink; `shots/` chỉ chứa ảnh; link ảnh trong README.md có thật. Xử lý cả dòng `[CHÚ Ý]` (ảnh thừa thì xoá khỏi shots/).
- Lệnh 2 phải exit 0. Script quét mã trần trong `design/features/<ID>/` và mã có tiền tố `<ID>/` (ví dụ `F001/BR-12`) ở `design/*.md`, `design/design-system/`, `design/_shared/`, `decisions/`, `context/`; mã không có định nghĩa trong SRS làm script báo lỗi.

## Removing a Research Run

Lượt research không dùng nữa thì xoá cả thư mục, không để lại nửa vời.

1. Tìm nơi đang link tới, kể cả data.js của lượt khác trỏ tới ảnh trong `<topic>/shots/`: `grep -rn "<topic>/" design planning`.
2. Sửa hoặc bỏ các link đó (component list, CLAUDE.md, prototype).
3. Xoá thư mục `<topic>/` (git còn giữ lịch sử) và dòng của nó trong `research/README.md` mục lục.
4. Flow: nếu tính năng không còn lượt research nào thì đổi ô Research trong bảng Progress của `planning/features.md` về "chưa có".
5. Chạy lại phần Check.

## When Mobbin Fails

Không có tool `mcp__mobbin__*`, Mobbin báo cần đăng nhập, hoặc lỗi giữa chừng: dừng, báo nguyên văn lỗi và đã làm tới bước nào. Không chuyển sang search web, không tả màn từ trí nhớ.
