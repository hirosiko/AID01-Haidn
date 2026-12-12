# Giao diện tooling dùng OS UI, theo shadcn/ui

> **Trạng thái:** đã chốt · **Ngày:** 2026-11-28

## Context

Giao diện của tooling (`<khâu> OS`) không dùng design system của sản phẩm, nên cần một bộ token và component riêng, dùng chung cho mọi hệ để các công cụ nhìn giống nhau.

## Decision

- Mọi giao diện tooling dùng **OS UI**: `design/_shared/os-ui/os-ui.css` (token, component), `os-icons.js` (icon).
- Token của OS UI lấy nguyên tên và giá trị từ shadcn/ui, theme neutral, light (`--background`, `--foreground`, `--primary`, `--muted`, `--border`, `--radius`…).
- Component (button, select, badge, card…) viết bằng CSS thuần theo thông số shadcn/ui, class tiền tố `os-`. Không dùng React, Tailwind, bước build hay CDN: tooling phải chạy được khi mở bằng `file://`.
- Icon dùng bộ Phosphor Icons, weight regular, gói trong `design/_shared/os-ui/os-icons.js` (chỉ chứa icon đang dùng).
- Bố cục trang tooling: các panel nổi (`.os-panel`) trên một nền canvas (`.os-canvas`), không dùng cột dính mép.
- Màu nghĩa ngoài bộ token shadcn/ui (`--os-info`, `--os-success`, `--os-warning`) lấy từ bảng màu Tailwind.
- Sản phẩm (màn prototype, design system) không nạp OS UI; tooling không nạp token `--ds-*` của sản phẩm.

## Consequences

- Trang tooling mới nạp `os-ui.css` trước CSS riêng; CSS riêng chỉ chứa bố cục và phần đặc thù, màu và radius lấy từ token.
- Cần icon chưa có thì lấy path từ file SVG regular của Phosphor thêm vào `os-icons.js`, không vẽ icon riêng, không dùng bộ khác.
- Cần component chưa có thì thêm vào `os-ui.css` theo thông số của shadcn/ui, không viết riêng trong từng công cụ.
- `design/_shared/research-viewer/` chưa dùng OS UI, phải chuyển khi đổi thành `Research OS`.
