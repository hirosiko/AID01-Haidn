# F001-food-ordering: design theo khâu

Design của tính năng Đặt ship đồ ăn, chia theo khâu đúng thứ tự workflow; khâu sau dựa trên output khâu trước. Trạng thái từng khâu ghi ở bảng Progress của `../../../planning/features.md`; xong một khâu thì cập nhật ô đó.

| # | Khâu | Làm khâu này thì đọc | KHÔNG đọc |
|---|---|---|---|
| 1 | `research/` | Skill `flow-research`; màn cần research: `../../../planning/F001-food-ordering.md`; đã có gì: `research/README.md` | `../../design-system/` (research component để ở đó) |
| 2 | `flow.md` | SRS mục 4.3, 6, 7: `../../../doc/ba/srs/F001-food-ordering.md` | `../../../sources/` |
| 3 | `prototype/` | `../../_shared/prototype-conventions.md`; spec của bước `prototype/specs/<step-slug>.md`; `flow.md`, screen inventory, SRS mục 4, 7, 9; component, token ở `../../design-system/` | Thư mục tính năng khác |
| 4 | `review/` | `prototype/`, SRS mục 4, 7, 9, `../../../planning/_generated/code-index/F001-food-ordering.md` | |
| 5 | `handoff/` | `prototype/`, `review/`, SRS mục 8, 10 | |

- Trong thư mục này viết mã trần (xem luật mã ở `../../../context/glossary.md`).
- `research/`: mỗi chủ đề flow một thư mục `research/<topic>/` (kebab-case) gồm `README.md` (phân tích), `data.js`, `index.html`, `shots/`; mục lục Chủ đề | File | Màn liên quan | Kết luận trong `research/README.md`. Component dự định build cho một bước: `research/component-list-<topic>.md`.
- Khâu `prototype/` dựng màn nào thì đọc mục Worth Learning, Things to Avoid của research chủ đề đó và component list tương ứng.
- `prototype/`: cấu trúc, `data-src`, spec bước theo `../../_shared/prototype-conventions.md`. Dựng một bước chỉ khi spec của bước đó đã được duyệt. Spec đã có: `prototype/specs/cart-checkout.md` (Bước 2, SCR-05, SCR-06; đã dựng), `prototype/specs/order-tracking.md` (Bước 3, SCR-07; chờ duyệt, đã dựng bản thử); mục lục `prototype/index.html`. Sửa prototype xong thì chạy `python3 scripts/build-code-index.py && python3 scripts/check-prototype.py F001-food-ordering cart-checkout`, phải exit 0; file coverage ở `review/_generated/`.
- Dữ liệu mẫu, scenario ở `prototype/data/<step-slug>.js` (không ghi mã); hàm tính tiền ở `prototype/assets/logic/<step-slug>.js`, test của nó ở `prototype/tests/<step-slug>.test.js`; câu MSG dựng bằng `P.msg` từ code index, không chép tay.
- Khâu chưa có thì tạo khi bắt đầu làm, không tạo thư mục rỗng. Thêm file ở đây thì chạy lại `python3 scripts/build-code-index.py`.
