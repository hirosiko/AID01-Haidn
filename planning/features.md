# Feature Registry

> **Đọc file này khi** cần tìm mọi tài liệu của một tính năng, xem tiến độ, hoặc thêm tính năng mới. Đây là nơi duy nhất ghi danh sách tính năng và trạng thái của chúng.

Mỗi tính năng một hàng trong cả hai bảng. Feature ID dạng `F<3 số>-<slug>`, ổn định, không đổi khi đổi tên hiển thị; mọi file, thư mục của tính năng mang đúng ID này trong đường dẫn.

## Documents

Từ ID ra mọi tài liệu của tính năng.

| ID | Tên | PRD | SRS | Screen inventory | Design | QA | Chỉ mục mã | Bản gốc | Open Questions |
|---|---|---|---|---|---|---|---|---|---|
| F001-food-ordering | Đặt ship đồ ăn | [PRD](../doc/po/prd/F001-food-ordering.md) | [SRS](../doc/ba/srs/F001-food-ordering.md) | [inventory](F001-food-ordering.md) | [flow](../design/features/F001-food-ordering/flow.md) · [research](../design/features/F001-food-ordering/research/README.md) · [prototype](../design/features/F001-food-ordering/prototype/index.html) (spec [Bước 2](../design/features/F001-food-ordering/prototype/specs/cart-checkout.md), [coverage](../design/features/F001-food-ordering/review/_generated/cart-checkout-coverage.md); [Bước 3](../design/features/F001-food-ordering/prototype/specs/order-tracking.md), [coverage](../design/features/F001-food-ordering/review/_generated/order-tracking-coverage.md); [Bước 4](../design/features/F001-food-ordering/prototype/specs/cancel-rate-report.md), [coverage](../design/features/F001-food-ordering/review/_generated/cancel-rate-report-coverage.md)) | `qa/F001-food-ordering/` (chưa có) | [code-index](_generated/code-index/F001-food-ordering.md) | `sources/F001-food-ordering/` | [open-questions](../decisions/open-questions/F001-food-ordering.md) |

## Progress

Mỗi ô: chưa có / đang làm / xong. Ai xong một khâu thì cập nhật ô của khâu đó.

| ID | PRD (PO) | SRS (BA) | Research | Flow | Prototype | Review | Handoff | QA (QC) |
|---|---|---|---|---|---|---|---|---|
| F001-food-ordering | xong | xong | đang làm | xong | đang làm | chưa có | chưa có | chưa có |

- Khâu Research → Handoff do Designer sở hữu, nằm trong `design/features/<ID>/`.
