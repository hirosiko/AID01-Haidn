# Divider: component spec

Đường kẻ mảnh tách các nhóm nội dung trong danh sách hoặc giữa các khối. Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng.

- Status: `beta` · Tầng: L2 Components · CSS: [divider.css](divider.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| full-width | Kẻ hết chiều ngang vùng chứa. |
| inset | Lùi đầu trái bằng padding của list item. |
| middle-inset | Lùi cả hai đầu. |

## Overview

Divider chỉ dùng khi khoảng trắng không đủ tách nhóm; không kẻ giữa mọi list item.

| Vai trò | Variant | Ví dụ |
|---|---|---|
| Tách hai khối lớn của màn | full-width | Giữa khối món và bảng phí |
| Tách nhóm trong danh sách | `inset` | Giữa các dòng món |
| Tách hai phần tử đứng cạnh nhau | `vertical` | Giữa hai hành động trên một hàng |

## Properties

Đánh dấu trên màn: `data-ds="divider"`.

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `full-width` · `inset` · `middle-inset` · `vertical` | không class · `.ds-divider--<variant>` | `full-width` |

- `vertical`: giãn theo chiều cao hàng khi cha là flex; cha không phải flex thì cao tối thiểu 24.

## States

Không có state tương tác.

## Tokens

| Phần | Token |
|---|---|
| Màu | `--ds-color-outline-variant` |
| Độ dày | `--ds-divider-thickness` |
| Khoảng lùi | `--ds-list-item-padding-x` |
| Cao tối thiểu (vertical) | `--ds-size-icon` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Divider trang trí dùng `<hr>` hoặc `role="separator"`; không chứa nội dung | Đọc mã màn |
| Không dùng divider làm dấu hiệu duy nhất phân nhóm (cần tiêu đề nhóm khi nhóm có nghĩa) | Xem màn |

## Do / Don't

| Do | Don't |
|---|---|
| Dùng khoảng trắng trước, divider sau | Kẻ divider giữa mọi hàng |
| `inset` khi item có leading | Divider full-width cắt ngang avatar |

## Usage in Product

| Màn | Phần tử | Variant |
|---|---|---|
| `F001/SCR-05` | Giữa các khối giỏ hàng | `middle-inset` |
| `F001/SCR-07` | Trong chi tiết đơn | `middle-inset` |

## Current Base

Nền hiện tại là Material 3: component Divider. Ánh xạ: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: không.

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Độ dày 1, màu `outline-variant`, khoảng lùi 16.
