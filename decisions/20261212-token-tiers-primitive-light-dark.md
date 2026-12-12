# Token ba tầng, có Primitive và Light / Dark

> **Trạng thái:** đã chốt, phần màu gốc và script sinh màu đã thay bằng [Design system là core](20261212-core-design-system-and-product-theme.md) · **Ngày:** 2026-12-12

## Context

Token màu trước đây ghi mã màu thẳng ở tầng vai trò, không có thang màu gốc và không có Dark; đổi màu thương hiệu phải sửa từng dòng.

## Decision

Token có 3 tầng: Primitive → Semantic → Component token. Light / Dark là hai mode của tầng Semantic. Màu gốc và cấu trúc khai ở `design/design-system/ds-profile.md`; `tokens/primitive.css` sinh bằng `scripts/build-primitive.py`.

## Consequences

- Đổi màu thương hiệu chỉ sửa màu gốc trong `ds-profile.md` rồi chạy script; không sửa mã màu ở `theme.css`, component hay màn.
- Token màu Semantic luôn trỏ về Primitive; component và màn không dùng `--ds-primitive-*`.
- Không tạo token kiểu `primary-dark`; Dark khai trong khối `[data-theme="dark"]` của `theme.css`.
- Variables trên Figma dựng theo cùng 3 collection (`Primitive`, `Semantic` có mode Light và Dark, `Component`).
