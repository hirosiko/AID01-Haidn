# Đặt tên tooling: `<khâu> OS`, phần bên trong theo vai trò

> **Trạng thái:** đã chốt · **Ngày:** 2026-11-28

## Context

Dự án tự build nhiều công cụ phục vụ việc làm sản phẩm (viewer, script kiểm, script sinh file). Chúng cần một cách đặt tên thống nhất, dùng lại được ở dự án khác, và tách rõ khỏi sản phẩm.

## Decision

- **Tooling** là mọi công cụ tự build để làm sản phẩm, không phải bản thân sản phẩm.
- Mỗi khâu có một hệ tooling, tên hiển thị `<khâu> OS`. "OS" chỉ dùng cho hệ trọn một khâu (công cụ + quy ước + skill), không dùng cho từng công cụ nhỏ.

| Khâu | Tên hiển thị | Thư mục, id |
|---|---|---|
| Research | `Research OS` | `research-os` |
| Prototype | `Prototype OS` | `prototype-os` |
| Design system | `Design System OS` | `design-system-os` |
| Handoff | `Handoff OS` | `handoff-os` |

- Thư mục và id viết kebab-case, không kèm version.
- Version theo `MAJOR.MINOR.PATCH`, ghi trong `CHANGELOG.md` của hệ đó và hiện trên UI nếu có. Version đầu của `Prototype OS` là `0.1.0`.
- Công cụ bên trong một hệ đặt tên `<thứ nó xử lý>-<vai trò>`, vai trò chỉ lấy trong 4 từ:

| Vai trò | Công cụ làm gì | Ví dụ |
|---|---|---|
| `viewer` | Hiển thị để người xem và duyệt | `prototype-viewer` |
| `checker` | Kiểm theo rule, trả đạt hoặc lỗi | `prototype-checker` |
| `builder` | Sinh file từ nguồn | `code-index-builder` |
| `runner` | Chạy một thứ khác | `logic-test-runner` |

- Tên tooling không chứa tên sản phẩm (`2food`) hay feature ID.
- Sản phẩm của dự án (màn, design system, tài liệu) dùng được khi không có tooling; tooling đọc chúng từ bên ngoài, không chèn markup, class hay CSS của mình vào.
- Tooling dùng chung cho mọi tính năng nằm một chỗ, không chép theo tính năng.

## Consequences

- Công cụ mới đặt tên theo bảng trên; cần vai trò thứ năm thì sửa file này trước.
- Phần đang có chưa theo tên mới và phải đổi: khung xem prototype trong `design/features/<ID>/prototype/assets/` (tách thành `design/_shared/prototype-os/`), `design/_shared/research-viewer/`, và các script `scripts/check-prototype.py`, `scripts/build-code-index.py`, `scripts/run-logic-tests.js`. Đổi tên script thì sửa mọi chỗ gọi trong `CLAUDE.md`, `README.md`, skill và quy ước.
- Màn prototype phải mở và chạy đủ state khi không có `Prototype OS`.
