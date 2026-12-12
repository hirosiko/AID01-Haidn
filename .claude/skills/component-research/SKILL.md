---
name: component-research
description: Research một UI component (button, list item, bottom sheet, chip, stepper…) song song từ screen thật trên Mobbin, component.gallery (tên gọi, biến thể từ các design system) và tài liệu Material 3, rồi viết phân tích (dùng để làm gì, khác component liên quan, anatomy, variant/state, naming, best practice) lưu vào design/design-system/<component>/research/<topic>/. Dùng khi được nhờ "research component X" hoặc trước khi spec một component.
---

# Component research

Kết quả: một thư mục `design/design-system/<component>/research/<topic>/` gồm `README.md` (phân tích), `data.js`, `index.html`, `shots/`. Đọc `.claude/skills/_shared/research-conventions.md` trước khi làm từ bước 3. Design system nền của dự án là Material 3 (`decisions/20261128-design-system-material-3.md`), nên mọi research phải có phần đối chiếu M3.

Điều kiện chạy: công cụ AI đang dùng phải kết nối Mobbin MCP (có tool `mcp__mobbin__*`) và có Node ≥ 18 cho `crawl.mjs`. Thiếu Mobbin thì dừng và báo người giao việc theo mục When Mobbin Fails của `_shared/research-conventions.md`; không bịa dữ liệu, không tự tạo `.mcp.json`.

## 1. Brainstorm scope first

- Chốt với người giao việc: component nào (tên M3 nếu có), dùng ở màn nào (mã kèm tính năng, ví dụ `F001/SCR-05` #13), state SRS cần phủ, platform (mặc định iOS).
- Lấy state cần phủ từ component list của tính năng (`design/features/<ID>/research/component-list-*.md`) hoặc SRS mục 4, 7.
- `design/design-system/<component>/` đã có research cùng chủ đề thì hỏi cập nhật hay tạo lượt mới. Thư mục component đang có người khác làm thì không ghi vào.

## 2. Collect from 3 sources in parallel

Ba nguồn độc lập; thiếu một nguồn thì ghi `[THIẾU: …]`, không bịa, không bỏ cả lượt.

### 2a. Mobbin

- `mcp__mobbin__search_screens`, `output_destination: "doc"`, `limit` 6–10; query tả màn có component trong ngữ cảnh dùng thật ("checkout screen with sticky place order button").
- Chọn màn thể hiện được state, bố cục khác nhau; ảnh đã có trong research flow của tính năng thì không tải lại, cho `image` trỏ tương đối tới ảnh đó (mục Images của `_shared/research-conventions.md`).

### 2b. component.gallery

- Luôn tra bằng `find`, không đoán slug (site gộp nhiều tên vào một trang, ví dụ Chip nằm trong Badge):
  ```bash
  node .claude/skills/component-research/crawl.mjs find <tên>
  ```
  Không thấy thì chạy lại với `--all`. Cache ở `.cache/component-gallery/` (không đưa lên git). Không thêm `--force` trừ khi được yêu cầu làm mới.
- Đọc `.cache/component-gallery/_find-<tên>.json`. `matchedBy: "tên chính"` → dùng cả trang `<slug>.json`. Khớp "tên gọi khác" / "tên trong ví dụ" → trang gộp: chỉ dùng `matchedExamples`, không lấy prose, guideline của trang đó.
- Lấy: `aliases`, `nameDistribution` (naming), `examples[]` có `screenshot` (chọn 8–12 design system lớn: Material, Carbon, GOV.UK, Polaris, Atlassian, Spectrum…), `prose["usage-guidelines"]`, `prose["resources"]`.
- Tóm tắt guideline: chọn tối đa 6 link trong `resources`, cần ít nhất 3 link đọc được. Ưu tiên Balsamiq, NN/g, UI Playbook, Open UI, Smashing, blog chuyên gia UX; bỏ thư viện code, Medium. WebFetch từng link với prompt cố định 4 mục: dùng để làm gì · khác component liên quan · tên từng state · 3–6 best practice; mục không có thì "không đề cập". Link chết thì lấy link kế và ghi lại trong mục Sources.

### 2c. Material 3

Thử theo thứ tự, dừng ở nguồn đầu tiên đọc được; nguồn đã thử mà không đọc được thì ghi vào mục Sources.

1. `https://m3.material.io/components/<component>/guidelines`: trang gốc, thường chỉ có khung JS, không đọc được.
2. material-web (component web chính thức của M3): `https://raw.githubusercontent.com/material-components/material-web/main/docs/components/<tên>.md`, ví dụ `button.md`, `list.md`, `chip.md`. Danh sách: `https://github.com/material-components/material-web/tree/main/docs/components`.
3. material-components-android, cho component material-web không có (bottom sheet, snackbar, top app bar, navigation bar, search bar…): `https://raw.githubusercontent.com/material-components/material-components-android/master/docs/components/<Tên>.md`, ví dụ `BottomSheet.md`, `Snackbar.md`, `TopAppBar.md`. Danh sách: `https://github.com/material-components/material-components-android/tree/master/docs/components`.

- Lấy: các variant M3 và mức nhấn mạnh, anatomy, thuộc tính, trạng thái hỗ trợ, tên token. Ghi rõ đã lấy từ nguồn số mấy. Cả 3 nguồn đều không đọc được thì ghi `[THIẾU: …]` trong file phân tích.

## 3. Download images, write data.js and index.html

- Ảnh Mobbin theo mục Images của `_shared/research-conventions.md`.
- Section Mobbin `layout: "grid"`, `platform: "ios"`, `url` = `mobbin_url` từng màn.
- Section component.gallery riêng, không trộn với Mobbin: `platform: "cg"`, `app` = tên design system; tải `screenshot` về `shots/<design-system>-<tên component>.webp` (đặt `image` là file đó, URL gốc ở `sourceImage`); `url` = docs gốc, `alt` ghi tên component trong design system đó; thêm `sources` với link trang component.gallery.
- Copy `design/_shared/research-viewer/template.html` thành `index.html`.

## 4. Write the analysis (README.md)

Cấu trúc cố định, theo thứ tự; mỗi fact ghi nguồn (tên nguồn khớp bảng Sources):

| Mục | Nội dung |
|---|---|
| Glossary | Term dùng trong file |
| Purpose | Dùng để làm gì; ngữ cảnh dùng thật kèm ảnh Mobbin |
| Differences | Bảng Component \| Dùng khi \| Nguồn, so với component dễ nhầm |
| Anatomy | Bảng Phần \| Bắt buộc \| Ghi chú (token M3) \| Nguồn; bố cục thấy trong ảnh |
| Variants & States | Variant M3 + mức nhấn mạnh; bảng state gộp, tên tiếng Anh chuẩn (Enabled, Hovered, Focused, Pressed, Disabled, Loading…); ánh xạ state SRS → state component |
| Naming | Bảng phân bố tên từ `nameDistribution`; cách chia của design system lớn; gợi ý tên dùng trong dự án (theo M3) |
| Best Practices | Nhóm theo chủ đề (label, thứ bậc, state, kích thước…), mỗi ý có nguồn |
| Sources | Bảng Nguồn \| Link \| Ghi chú (tóm tắt bằng máy, link chết, `[THIẾU]`) |

- Không copy nguyên đoạn dài từ nguồn; chỉ tóm tắt và dẫn link.
- Thêm dòng vào `design/design-system/<component>/research/README.md`: Chủ đề | File | Dùng ở (mã kèm tính năng) | Kết luận một câu.

## 5. Connect results

- Ghi link tới lượt research ở cột Ghi chú của hàng component tương ứng trong `design/features/<ID>/research/component-list-*.md`.
- Spec component (token, kích thước, state chốt) là bước sau, nằm ở `design/design-system/<component>/`, không viết trong thư mục research.

## 6. Check and report

- Chạy phần Check của `_shared/research-conventions.md`.
- Báo cáo ngắn: tên gọi khác của component, variant M3, danh sách state, 3–5 best practice chính, nguồn đọc được / không đọc được, link `README.md` và `index.html`.
