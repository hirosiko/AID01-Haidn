# Design system là core, 2food là sản phẩm dùng core

> **Trạng thái:** đã chốt · **Ngày:** 2026-12-12

## Context

Design system đang mang màu và tên của 2food, nên sản phẩm khác không dùng lại được; tầng Primitive sinh bằng script riêng, không đối chiếu được với bảng màu phổ biến nào.

## Decision

- `design/design-system/` là core, không gắn sản phẩm: Primitive lấy nguyên bảng Tailwind CSS v3.4.17; Semantic và component giữ tên cũ.
- Sản phẩm thêm tầng Theme ở `design/product/theme.css`: mỗi vai màu của core trỏ vào một họ Primitive. Đổi sản phẩm là đổi file này.
- Mọi design item xếp vào 5 tầng theo `design/design-system/layer-rules.md`: L1–L3 thuộc core, L4–L5 thuộc sản phẩm. AI chỉ đề xuất promote lên core; Designer duyệt.
- Core tạm nằm trong thư mục dự án 2food; sẽ tách thành repo riêng.

## Consequences

- Thay phần "màu gốc và script sinh thang màu" của [Token ba tầng](20261212-token-tiers-primitive-light-dark.md); cấu trúc Semantic, Light / Dark của quyết định đó giữ nguyên.
- `scripts/build-primitive.py` đổi thành `scripts/check-contrast.py`, chỉ còn kiểm tương phản.
- Khi tách repo: bỏ dòng `@import` theme trong `tokens/tokens.css` của core; sản phẩm nhận core theo version và nạp theme của mình sau `tokens.css`.
- Quantity stepper, Progress stepper, Photo upload, Map lên core (L2). Bottom action bar tách đôi: khung ở core, phần giỏ và tổng tiền thành Order summary (L5) trong `design/snowflake/`. Thay bảng phân loại của [Tách tầng Snowflake](20261212-snowflake-tier.md).
