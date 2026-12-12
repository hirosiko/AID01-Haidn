# Prototype dựng trên design system, nền thay được

> **Trạng thái:** đã chốt · **Ngày:** 2026-11-28

## Context

Prototype cần dựng trên token và component có spec, để mọi màn thống nhất và đổi giao diện không phải sửa từng màn. Design system nền có thể đổi về sau.

## Decision

- Prototype và mọi khâu design dùng design system ở `design/design-system/`; rule từng khâu ở `design/design-system/rules-by-stage.md`.
- Màn, spec prototype, flow, handoff chỉ dùng tên trung lập: token `--ds-*`, class `ds-*`, thuộc tính `data-ds="<component>"`; không chứa `md`, `m3`, `material`.
- Mọi thứ riêng của design system nền nằm trong một thư mục `design/design-system/base/<tên-nền>/`; `tokens/tokens.css` khai tên token và nạp nền bằng một dòng. Nền hiện tại: Material 3 (`base/material-3/`).
- Cần component: tra Component Index → nền → chỉ khi cả hai không có mới research và viết spec custom. Component có trong nền có spec ngắn; spec đầy đủ chỉ cho component custom.

## Consequences

- Prototype F001 phải chuyển từ token, CSS tự định nghĩa trong `prototype/assets/app.css` và `data-m3` sang `design-system/` và `data-ds`.
- `scripts/check-prototype.py` thêm các kiểm có ghi "Có" ở cột Script của `rules-by-stage.md`.
- Đổi nền theo mục Swapping the Base Design System trong `design/design-system/README.md`; không sửa màn, spec prototype, flow.
- `20261128-design-system-material-3.md` vẫn hiệu lực ở nghĩa M3 là nền hiện tại; tên token, class M3 không được dùng ngoài `base/material-3/`.
