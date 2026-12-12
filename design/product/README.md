# Product: phần riêng của 2food trên design system

> **Đọc file này khi** đổi màu thương hiệu, thêm feature, xếp tầng một component, hoặc xét đưa một component lên core.

`design/design-system/` là core, không gắn sản phẩm nào. Thư mục này là phần 2food thêm vào: theme và cấu hình xếp tầng. Quy tắc xếp tầng: [layer-rules.md](../design-system/layer-rules.md).

## Glossary

| Term | Nghĩa |
|---|---|
| vai màu | Một nhóm màu core cần sản phẩm chỉ định, ví dụ `brand`; có 11 bậc 50–950. |
| họ | Một dải màu trong Primitive của core, ví dụ `orange`. |

## Theme

`theme.css` gán mỗi vai màu vào một họ của Primitive ([tokens/primitive.css](../design-system/tokens/primitive.css)). Core tự suy ra mọi token Semantic ở Light và Dark.

| Vai màu | Họ đang chọn | Dùng cho |
|---|---|---|
| `brand` | `orange` | Primary |
| `secondary` | `orange` | Bề mặt tô nhẹ, mục đã chọn |
| `accent` | `amber` | Điểm nhấn phụ, cảnh báo |
| `neutral` | `stone` | Nền, chữ |
| `neutral-variant` | `stone` | Viền, chữ phụ |
| `danger` | `red` | Lỗi |
| `success` | `green` | Thành công |
| `rating` | `amber` | Sao đánh giá |

- Đổi màu: đổi tên họ trong khối tương ứng của `theme.css`, rồi chạy `python3 scripts/check-contrast.py`.
- Không ghi mã màu, không khai Light / Dark trong theme.
- Màu thương hiệu 2food chưa được PO duyệt: xem Open Questions.

## Layer Configuration

| Khoá | Giá trị |
|---|---|
| `DOMAIN_TERMS` | đơn, giỏ, món, quán, tài xế, khách, phí giao, tạm tính, voucher, bồi hoàn, đặt lại, ví |
| `FEATURES` | `F001-food-ordering` |
| `PROMOTE_THRESHOLD` | 2 feature để lên L4 · 3 lần lặp để đề xuất token |

`DOMAIN_TERMS` rút từ `context/glossary.md` mục Terms; thêm feature thì thêm vào `FEATURES` theo `planning/features.md`.

## Layer Audit

Audit ngày 2026-12-12, theo tên, nội dung, cấu trúc và số feature dùng. Sản phẩm mới có 1 feature nên chưa item nào đủ điều kiện L4.

| item | layer | reason | confidence | promote_candidate | issues |
|---|---|---|---|---|---|
| Token (màu, chữ, space, radius, elevation, state, motion) | L1 Foundations | Câu 1: chỉ là giá trị | high | | |
| Badge, Banner, Button, Card, Checkbox, Chip, Divider, Icon button, List item, Menu, Progress indicator, Radio button, Rating, Skeleton, Snackbar, Switch, Tabs, Tag, Text field, Top app bar | L2 Components | Câu 2: một phần tử, tên trung lập, nội dung là slot | high | | |
| Bottom sheet, Dialog, Search, Carousel | L2 Components | Câu 2: tên trung lập, nội dung là slot; có chứa L2 khác (được phép) | medium | | Carousel: tỉ lệ ảnh `4 / 3` viết thẳng (S6) |
| Quantity stepper, Progress stepper, Photo upload, Map | L2 Components | Câu 2: tên và nội dung trung lập; Designer duyệt đưa lên core ngày 2026-12-12 | high | | |
| Bottom action bar | L2 Components | Câu 2: khung thanh dưới, nội dung là slot; phần giỏ và tổng tiền đã tách sang Order summary | high | | |
| Empty state | L3 Patterns | Câu 3: ghép icon, text, Button cho bài toán "không có dữ liệu" | high | | Đang nằm chung thư mục với L2 |
| Order summary | L5 Snowflakes | Biết cấu trúc giỏ và đơn (S2); dùng ở 1 feature | high | | |

Tổng hợp: L1 1 nhóm · L2 29 · L3 1 · L4 0 · L5 1. Không có `confidence: low`, không có đề xuất promote đang chờ. 1 issue (Carousel).

## Open Questions

- Màu thương hiệu 2food: đang chọn họ `orange`, primary ra `#C2410C` (bậc 700, chữ trắng đạt 4.5:1). Ai chốt: PO.
- `DOMAIN_TERMS` do Designer rút từ glossary, chưa được PO soát.
