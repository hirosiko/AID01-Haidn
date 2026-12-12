# Snowflake

Item gắn nghiệp vụ của 2food (L4 Recipes, L5 Snowflakes), ghép từ component của core. Quy tắc xếp tầng và điều kiện đưa một item lên core: [layer-rules.md](../design-system/layer-rules.md); bảng audit và cấu hình của sản phẩm: [product/README.md](../product/README.md).

## Glossary

| Term | Nghĩa |
|---|---|
| core | [Design system](../design-system/README.md): L1 Foundations, L2 Components, L3 Patterns; không biết nghiệp vụ. |
| L4 Recipe | Item gắn nghiệp vụ, dùng ở từ 2 feature. |
| L5 Snowflake | Item gắn nghiệp vụ, dùng ở đúng 1 feature. |
| instance | Một lần dùng component ở tầng trên; sửa component thì mọi instance đổi theo. |
| screen | Một màn của một tính năng, mã `SCR-NN`. |

## Overview

Tầng trên chỉ lấy instance từ tầng dưới, không ngược lại.

| Tầng | Thuộc | Chứa | Nằm ở |
|---|---|---|---|
| L1 Foundations | Core | Token; theme của sản phẩm chọn họ màu | `../design-system/tokens/`, `../design-system/base/`, `../product/theme.css` |
| L2 Components | Core | 29 component | `../design-system/<component>/` |
| L3 Patterns | Core | Empty state | `../design-system/<component>/` |
| L4 Recipes | 2food | Chưa có (sản phẩm mới có 1 feature) | `<item>/` trong thư mục này |
| L5 Snowflakes | 2food | 1 item ở bảng dưới | `<item>/` trong thư mục này |

- Màn của từng tính năng (`../features/<ID>/prototype/screens/`) ghép từ mọi tầng; flow handoff dựng từ màn.
- Trang xem các tầng: [structure/index.html](../_shared/structure/index.html).
- Item ở đây đặt tên, viết spec, CSS, examples theo [conventions.md](../design-system/conventions.md); class là `ds-<folder>`, đánh dấu `data-ds="<folder>"`.
- Item không viết lại thứ core đã có: ghép instance của core, chỉ thêm bố cục riêng.

## Component Index

| Component | Folder (`data-ds`) | Ghép từ component base | Variant / state dự án dùng | Màn dùng (F001) |
|---|---|---|---|---|
| Order summary | `order-summary` | đặt trong Bottom action bar; ghép Button, Skeleton | total (loading); cart (default, hover, focus, pressed) | SCR-01, 03, 05 |

Mỗi folder có `spec.md`, `<folder>.css`, `examples.html`. Màn nạp CSS bằng đường dẫn tương đối tới `design/snowflake/<folder>/<folder>.css`.

## Why Each Item Is Here

| Item | Lý do |
|---|---|
| Order summary | Biết trước cấu trúc của giỏ và đơn: số món, tạm tính, tổng thanh toán (tín hiệu S2); mới dùng ở F001 nên là L5 |
