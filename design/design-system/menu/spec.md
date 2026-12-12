# Menu: component spec

Danh sách lựa chọn nổi, mở từ một nút. Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [menu.css](menu.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| anchor | Phần tử mở menu (Icon button "thêm", chip có dropdown). |
| menu item | Một dòng lựa chọn trong menu. |
| selected | Item đang được chọn (menu chọn một, ví dụ sắp xếp). |

## Overview

Menu hiện tạm thời gần anchor; chọn một item thì menu đóng.

| Vai trò | Ví dụ trong sản phẩm |
|---|---|
| Hành động phụ của một dòng | Sửa, xoá địa chỉ đã lưu |
| Chọn một giá trị từ danh sách ngắn | Sắp xếp kết quả tìm |

- Không dùng khi: lựa chọn cần mô tả dài hoặc nhiều hơn 7 item → [Bottom sheet](../bottom-sheet/spec.md); hành động huỷ, xoá cần xác nhận → mở [Dialog](../dialog/spec.md) sau khi chọn.

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `items` | danh sách | `<button class="ds-menu__item">` trong `.ds-menu` (`role="menu"`) | – |
| `icon` | `true` · `false` | `<svg class="ds-menu__icon">` đầu item; menu chọn một dùng icon check ở item đang chọn và `<span class="ds-menu__icon"></span>` rỗng giữ chỗ ở item chưa chọn để nhãn thẳng hàng | `false` |
| `selected` | `true` · `false` | `aria-checked="true"` · `.is-selected` | `false` |
| `disabled` | `true` · `false` | `disabled` · `.is-disabled` | `false` |
| `divider` | `true` · `false` | `<hr class="ds-menu__divider">` | `false` |
| `static` | `true` · `false` | `.ds-menu--static` (đặt trong luồng, cho trang xem thử) | `false` (absolute) |

Màn tự đặt `top`/`right` theo anchor. Đánh dấu trên màn: `data-ds="menu"`.

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Default | mặc định | Nền menu `--ds-color-surface-container` |
| Hover · Focus · Pressed (item) | `:hover` `:focus-visible` `:active` · `.is-hover` `.is-focus` `.is-pressed` | State layer theo `--ds-state-*-opacity`; focus thêm focus ring vẽ bên trong item |
| Selected (item) | `aria-checked="true"` · `.is-selected` | Nền `--ds-color-secondary-container`; chữ và icon `--ds-color-on-secondary-container` |
| Disabled (item) | `disabled` · `.is-disabled` | Chữ và icon × `--ds-state-disabled-content-opacity` |

## Tokens

| Phần | Token |
|---|---|
| Container | `--ds-color-surface-container`, `--ds-elevation-2`, `--ds-menu-radius` |
| Item: chữ · icon | `--ds-color-on-surface` · `--ds-color-on-surface-variant` |
| Item selected | `--ds-color-secondary-container`, `--ds-color-on-secondary-container` |
| Kích thước | `--ds-menu-item-height`, `--ds-menu-min-width`, `--ds-menu-max-width`, `--ds-size-icon`, `--ds-space-sm`, `--ds-space-md` |
| Chữ | `--ds-type-label-large`, `--ds-type-label-large-tracking` |
| Divider | `--ds-divider-thickness`, `--ds-color-outline-variant` |
| State layer | `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity`, `--ds-state-disabled-content-opacity` |
| Focus ring | `--ds-focus-ring-width`, `--ds-focus-ring-color` |
| Chuyển động | `--ds-motion-duration-short-2`, `--ds-motion-easing-standard` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Anchor có `aria-haspopup="menu"`, `aria-expanded` | Đọc mã màn |
| Menu `role="menu"`, item `role="menuitem"` (`menuitemradio` khi chọn một) | Đọc mã màn |
| Esc hoặc chạm ngoài thì đóng, focus về anchor | Thao tác |
| Item cao ≥ 48 | Đo trên màn |

## Do / Don't

| Do | Don't |
|---|---|
| Nhãn item ngắn, một dòng | Nhãn xuống dòng, cắt chữ |
| Item phá huỷ ("Xoá") đặt cuối | Đặt "Xoá" đầu menu |
| Menu nằm trong vùng chứa, không tràn mép khung | Menu bị khung cắt mất |

## Usage in Product

| Màn | Phần tử | Ghi chú |
|---|---|---|
| `F001/SCR-02` | #4 Sắp xếp (mở từ Chip có dropdown) | item `selected` theo cách sắp xếp đang dùng |
| `F001/SCR-06` | #2 Icon button "thêm" của địa chỉ đã lưu | Sửa, Xoá |

## Current Base

Nền hiện tại là Material 3: component Menus. Ánh xạ và số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: không.

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Item cao 48, min 112 / max 280, bo 4, nền selected `secondary-container` lấy theo hiểu biết về M3.
