# Base: Material 3

Nền hiện tại của design system. Mọi thứ riêng của Material 3 (M3) nằm trong thư mục này; đổi nền theo mục Swapping the Base Design System trong `../../README.md`.

## Glossary

| Term | Nghĩa |
|---|---|
| token nguồn `--md-*` | Token theo tên M3 (`md.sys.color.primary` → `--md-sys-color-primary`); chỉ dùng trong thư mục này. |
| bảng bậc | Quy luật gán mỗi role màu vào một bậc của vai màu trong theme sản phẩm, khác nhau giữa Light và Dark; phỏng theo bảng tone của M3. |

## Overview

`theme.css` gán giá trị cho mọi token `--ds-*`: màu qua token nguồn `--md-*` trỏ về vai màu của theme sản phẩm (`--ds-theme-*`), theme trỏ về Primitive (`../../tokens/primitive.css`), còn lại gán số trực tiếp. Light khai ở `:root`, Dark ở khối `[data-theme="dark"]` và chỉ khai lại màu.

- Màu theo bảng bậc ghi ở (`../../ds-profile.md` mục Light and Dark). Typescale, shape, elevation lấy từ bộ token M3 đang dùng trong prototype F001; state layer, motion và component token theo M3 baseline.
- Ánh xạ token `--md-*` → `--ds-*`: mỗi dòng `--ds-x: var(--md-y)` trong `theme.css`.
- Màu bổ sung (`--ds-color-success*`, `--ds-color-rating`): M3 không có role này; dự án tự đặt, trỏ về họ `green`, `amber`.

## Component Mapping

Component trung lập → component M3 ở cột "Component M3 tương ứng" của Component Index (`../../README.md`). Chỗ lệch khỏi M3 ghi trong mục Current Base của từng `spec.md`.

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Số đo component (chiều cao, padding, cỡ icon), state layer, motion lấy theo hiểu biết về M3 baseline; chưa đối chiếu với trang M3 hay gói token chính thức.
- Primitive là bảng Tailwind, không phải tonal palette của M3: role màu giữ tên M3 nhưng giá trị không trùng Material Theme Builder.
- Typeface: Roboto nếu máy có sẵn, không tải font ngoài; font chính thức của sản phẩm: `TBD`.
