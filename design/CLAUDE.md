# design/: output thiết kế theo tính năng và phần dùng chung

Designer sở hữu vùng này. Có 2 loại thư mục con: theo tính năng (`features/<ID>/`, 5 khâu: research → flow → prototype → review → handoff; trạng thái ở bảng Progress của `../planning/features.md`) và dùng chung cho mọi tính năng (`design-system/`, `snowflake/`, `ux-writing/`, `_shared/`).

| Làm gì | Đọc | KHÔNG đọc |
|---|---|---|
| Làm design cho một tính năng | `features/<ID>/CLAUDE.md` (tìm ID ở `../planning/features.md`) | Thư mục tính năng khác trong `features/` |
| Research flow | Skill `flow-research`; kết quả ở `features/<ID>/research/<topic>/` | `design-system/` |
| Cần một component | Component Index trong `design-system/README.md` (core) và `snowflake/README.md` (item nghiệp vụ của 2food) → nền (`design-system/base/`); rule theo khâu: `design-system/rules-by-stage.md` | `design-system/base/` khi chỉ dùng component |
| Research component (chỉ khi Index và nền đều không có) | Skill `component-research`; kết quả ở `design-system/<component>/research/<topic>/` | `features/` (trừ component list `features/<ID>/research/component-list-*.md`) |
| Viết spec, dựng, review prototype | Skill `build-prototype`; `_shared/prototype-conventions.md`, rồi `features/<ID>/CLAUDE.md` | Thư mục tính năng khác |
| Thêm, sửa, đặt tên, phát hành component hoặc token | `design-system/conventions.md`; token: `design-system/ds-profile.md`; component mới đặt ở tầng nào: `design-system/layer-rules.md`; theme và cấu hình của sản phẩm: `product/README.md` | `features/` |
| Spec component; token | `design-system/`; nền là Material 3 (`../decisions/20261128-design-system-material-3.md`) | `features/` (trừ khi cần biết màn nào dùng component) |
| Viết copy, voice & tone | `ux-writing/`, SRS mục 9 (MSG) của tính năng | PRD (không có copy) |

- `design-system/<component>/`: research (`research/`), sau này spec, token của component dùng lại giữa các tính năng. Không sửa thư mục component khi không được giao. Mã nghiệp vụ trong `design-system/` viết kèm tính năng (`F001/SCR-05`).
- `_shared/prototype-conventions.md`: quy ước chung của khâu prototype (cấu trúc thư mục, `data-src`, chế độ Xem nguồn, Viewer Contract, spec bước, script kiểm tra, review).
- `_shared/prototype-os/`: Prototype OS, gồm prototype viewer là trang xem prototype (device frame, bộ chuyển state và scenario, công cụ giả lập, Xem nguồn); mọi tính năng dùng chung, không chép, không sửa cho riêng một tính năng. Màn không chứa gì của viewer; hai bên nói chuyện theo mục Viewer Contract.
- `_shared/structure/`: trang xem cấu trúc 5 tầng (token → component của core → item nghiệp vụ → screen → flow handoff); dữ liệu trong `_generated/` do `scripts/build-ds-manifest.py` sinh, không viết tay nội dung vào trang.
- `_shared/os-ui/`: OS UI, gồm `os-ui.css` (token và component theo shadcn/ui, CSS thuần, bố cục panel nổi) và `os-icons.js` (icon Phosphor) cho giao diện của mọi tooling; sản phẩm không nạp file này (`../decisions/20261128-os-ui-shadcn.md`).
- `_shared/sample-data/`: bộ data mẫu dùng chung (quán, món, giá, đơn, ảnh món 800 × 800 chỉ dùng demo) cho prototype, Figma, test case; sửa `.json` rồi chạy `build.py`, đọc `README.md` trước.
- `_shared/research-viewer/`: template, CSS, JS, font của trang xem ảnh research; mọi lượt research dùng chung, không chép, không sửa cho riêng một lượt.
- Ảnh research (Mobbin, component.gallery) lưu trong `shots/` của lượt research, không hotlink; ảnh đã có ở lượt khác thì trỏ tương đối, không copy (`../decisions/20261128-research-images-in-repo.md`).
- `ux-writing/` (chưa có): voice & tone, bảng copy gắn mã MSG; mã viết kèm tiền tố tính năng (luật ở `../context/glossary.md`).
- Thứ dùng chung không lặp lại trong từng tính năng; tính năng chỉ link tới. Thư mục chưa có thì tạo khi bắt đầu làm, không tạo rỗng trước.
