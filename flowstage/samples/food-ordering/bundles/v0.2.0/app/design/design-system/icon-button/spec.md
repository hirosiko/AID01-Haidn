# Icon button: component spec

Nút chỉ có icon, cho hành động phụ hoặc lặp lại nhiều lần (quay lại, gọi, nhắn tin, xoá, mở menu). Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [icon-button.css](icon-button.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| variant | Mức nhấn mạnh: standard, filled, tonal, outlined. |
| toggle | Icon button giữ trạng thái bật/tắt (`aria-pressed`). |
| selected | Toggle đang bật. |
| touch target | Vùng chạm tối thiểu `--ds-size-touch-target`, lớn hơn container. |

## Overview

Icon button không có nhãn chữ, nên chỉ dùng khi icon đủ quen để hiểu ngay.

| Vai trò | Variant | Ví dụ trong sản phẩm |
|---|---|---|
| Hành động trên thanh tiêu đề, trong list item | standard (không class variant) | Quay lại, menu thêm, ⓘ giải thích phí, mở rộng chi tiết |
| Hành động chính của một card | `tonal` | Gọi, Nhắn tin trên card tài xế |
| Hành động nổi bật nhất trong một nhóm icon | `filled` | Gửi tin nhắn |
| Nút tăng giảm, xoá trong lưới ảnh | `outlined` (thường kèm `--small`) | Nút − / + của Quantity stepper |

- Không dùng khi: hành động cần nhãn chữ để hiểu → [Button](../button/spec.md); hành động chính của cả màn → Button `filled`.

## Properties

API của component trong CSS. Đánh dấu trên màn: `data-ds="icon-button"`.

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `standard` · `filled` · `tonal` · `outlined` | `.ds-icon-button--<variant>` (`standard`: không class) | `standard` |
| `size` | `medium` · `small` | `.ds-icon-button--small` (`medium`: không class) | `medium` |
| `toggle` | `true` · `false` | `true`: có `aria-pressed="true\|false"` (toggle chưa chọn chỉ bật bằng `aria-pressed="false"`, không có class ép tĩnh) | `false` |
| `selected` | `true` · `false` | `aria-pressed="true"` · `.is-selected` | `false` |
| `disabled` | `true` · `false` | `disabled` · `aria-disabled="true"` · `.is-disabled` | `false` |
| `icon` | `svg` (slot) | `<svg class="ds-icon-button__icon">` | – (bắt buộc) |

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Default | mặc định | Màu theo variant |
| Hover | `:hover` · `.is-hover` | State layer `--ds-state-hover-opacity` |
| Focus | `:focus-visible` · `.is-focus` | State layer `--ds-state-focus-opacity` + focus ring |
| Pressed | `:active` · `.is-pressed` | State layer `--ds-state-pressed-opacity` |
| Selected | `aria-pressed="true"` · `.is-selected` | Standard: icon `--ds-color-primary`; outlined: nền `--ds-color-inverse-surface` |
| Disabled | `disabled` · `.is-disabled` | Icon on-surface × disabled-content-opacity; filled, tonal có nền on-surface × disabled-container-opacity |

## Tokens

| Phần | standard | filled | tonal | outlined |
|---|---|---|---|---|
| Nền | trong suốt | `--ds-color-primary` | `--ds-color-secondary-container` | trong suốt |
| Icon | `--ds-color-on-surface-variant` | `--ds-color-on-primary` | `--ds-color-on-secondary-container` | `--ds-color-on-surface-variant` |
| Viền | – | – | – | `--ds-color-outline`, `--ds-icon-button-outline-width` |
| Toggle tắt | – | nền `--ds-color-surface-container-highest`, icon `--ds-color-primary` | nền `--ds-color-surface-container-highest` | – |
| Toggle bật | icon `--ds-color-primary` | như mặc định | như mặc định | nền `--ds-color-inverse-surface`, icon `--ds-color-inverse-on-surface`, không viền |

| Nhóm | Token |
|---|---|
| Kích thước | `--ds-icon-button-size`, `--ds-icon-button-icon-size`, `--ds-size-touch-target`, `--ds-size-icon-sm` (small); container small nhỏ hơn `--ds-space-sm` |
| Hình | `--ds-icon-button-radius` |
| State | `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity`, `--ds-state-disabled-content-opacity`, `--ds-state-disabled-container-opacity` (trên `--ds-color-on-surface`); `--ds-focus-ring-width`, `--ds-focus-ring-color`, `--ds-focus-ring-offset` |
| Chuyển động | `--ds-motion-duration-short-2`, `--ds-motion-easing-standard` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Có `aria-label` nói hành động ("Quay lại", "Gọi tài xế") | Đọc mã màn |
| Toggle có `aria-pressed` | Đọc mã màn |
| Vùng chạm ≥ 48 × 48 kể cả `--small` (vùng chạm do `::after` giữ) | Đo trên màn |
| Các icon button cạnh nhau cách nhau đủ để vùng chạm không chồng | Đo trên màn |

## Do / Don't

| Do | Don't |
|---|---|
| Dùng icon quen thuộc, nghĩa rõ | Dùng icon tự vẽ khó đoán mà không có nhãn |
| Một icon button `filled` mỗi nhóm | Nhiều icon button `filled` cạnh nhau |
| Nút − ở số lượng nhỏ nhất thì disabled hoặc đổi thành xoá, theo spec màn | Ẩn nút −, làm hàng nhảy |

## Usage in Product

| Màn | Phần tử | Variant |
|---|---|---|
| Mọi màn có thanh tiêu đề | Quay lại, đóng | standard |
| `F001/SCR-03` | #4 Tìm trong quán · #6 "+" trên dòng món | standard · `tonal` |
| `F001/SCR-04`, `F001/SCR-05`, `F001/SCR-09` | Nút − / + của Quantity stepper | `outlined` `--small` |
| `F001/SCR-05` | #9 ⓘ giải thích phí | standard |
| `F001/SCR-06` | #2 menu thêm của địa chỉ đã lưu | standard |
| `F001/SCR-07` | #5 Gọi, Nhắn tin · #6 Gửi tin · #9 mở rộng chi tiết | `tonal` · `filled` · standard |
| `F001/SCR-08`, `F001/SCR-09` | Xoá ảnh trong lưới ảnh | standard |

## Current Base

Nền hiện tại là Material 3: component Icon buttons. Ánh xạ variant, số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: `--small` (container nhỏ hơn 8px, icon 18) là mở rộng của dự án cho Quantity stepper.

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Container 40, icon 24, viền outlined dùng `outline` hay `outline-variant`.
- Màu nút ⓘ và nút trong lưới ảnh: dùng standard, chưa có nguồn M3 cho nút nằm trên ảnh.
