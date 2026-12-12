# Design system dựng và review bằng code, không dựng trên Figma

> **Trạng thái:** đã chốt · **Ngày:** 2026-12-12

## Context

Design system có hai bản phải giữ khớp tay: CSS trong repo và Library trên Figma. Bản Figma lệch dần (thiếu tầng Primitive, mode Dark, tên state cũ, Text field thiếu state), và mỗi thay đổi phải làm hai lần.

## Decision

Code là nơi duy nhất dựng design system. Mỗi component có `examples.html` dựng mọi variant, state bằng CSS thật của nó (`design/design-system/conventions.md` mục Examples). Review design system trên Flowstage (tool review dùng chung của team), nơi mỗi component là một card sinh từ `examples.html`, token và manifest trong `design/design-system/_generated/`.

## Consequences

- Không dựng, không cập nhật component hay Variables trên Figma; file Figma cũ không còn là nguồn.
- Component chưa có `examples.html` thì chưa xem được, không lên `stable`.
- Hình sai thì sửa CSS của component; không vá trong `examples.html`.
- Sau khi sửa token, component, ví dụ: chạy `python3 scripts/build-ds-manifest.py` rồi xuất lại trang xem.
- Bản handoff của tính năng trỏ tới spec và `examples.html`, không trỏ tới node Figma của component.
