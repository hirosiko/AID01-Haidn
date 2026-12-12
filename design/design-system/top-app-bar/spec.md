# Top app bar: component spec

Thanh đầu màn chứa tiêu đề, nút back hoặc đóng, và hành động của màn. Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [top-app-bar.css](top-app-bar.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| small | Thanh một hàng: nút dẫn đầu, tiêu đề, hành động. |
| large | Thanh cao, tiêu đề lớn ở hàng dưới; thu về small khi nội dung cuộn. |
| navigation icon | Nút đầu thanh: back (←) hoặc đóng (✕). |
| title button | Tiêu đề chạm được kèm icon mũi tên xuống, mở lựa chọn (ví dụ địa chỉ giao). |
| scrolled | Nội dung đang cuộn dưới thanh; nền thanh đổi để tách khỏi nội dung. |

## Overview

Mỗi màn có tối đa một top app bar.

| Vai trò | Variant | Ví dụ trong sản phẩm |
|---|---|---|
| Màn con có nút back, màn sheet/flow có nút đóng | `small` | Giỏ hàng, địa chỉ, theo dõi đơn, đánh giá |
| Đầu màn có ngữ cảnh chạm được | `small` + title button | Địa chỉ giao ở trang chủ |
| Trang có tiêu đề lớn (tên quán) | `large` → `small` khi cuộn | Trang quán |

- Không dùng khi: thanh hành động chính ở đáy → [Bottom action bar](../bottom-action-bar/spec.md).

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `small` · `large` | `.ds-top-app-bar` · `+ .ds-top-app-bar--large` | `small` |
| `navigationIcon` | `none` · `back` · `close` | không có · `.ds-icon-button` đầu thanh, `aria-label="Quay lại"` / `"Đóng"` | `back` |
| `title` | chuỗi | `.ds-top-app-bar__title` (`h1`) | – |
| `subtitle` | `true` · `false` | `.ds-top-app-bar__subtitle` trong title (cả `small` và `large`) | `false` |
| `titleButton` | `true` · `false` | `<button class="ds-top-app-bar__title-button"><span>…</span><svg class="ds-top-app-bar__icon">` trong title (cả `small` và `large`) | `false` |
| `actions` | 0–3 Icon button | `.ds-top-app-bar__actions` | không |
| `scrolled` | `true` · `false` | `.is-scrolled` (màn bật khi cuộn) | `false` |

Đánh dấu trên màn: `data-ds="top-app-bar"`.

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Ở đầu trang | mặc định | Nền `--ds-color-surface` |
| Đã cuộn | `.is-scrolled` | Nền `--ds-color-surface-container` |
| Large thu về small | màn đổi `--large` → bỏ class khi cuộn qua tiêu đề | Chiều cao `--ds-top-app-bar-height-large` → `--ds-top-app-bar-height` |
| Title button: hover · focus · pressed | `:hover` `:focus-visible` `:active` · `.is-*` | State layer, focus ring |

## Tokens

| Phần | Token |
|---|---|
| Container | `--ds-color-surface` · `.is-scrolled`: `--ds-color-surface-container` |
| Tiêu đề small · large | `--ds-type-title-large`, `--ds-type-title-large-tracking` · `--ds-type-headline-medium`, `--ds-type-headline-medium-tracking`; `--ds-color-on-surface` |
| Subtitle | `--ds-type-body-medium`, `--ds-type-body-medium-tracking`, `--ds-color-on-surface-variant` |
| Kích thước | `--ds-top-app-bar-height`, `--ds-top-app-bar-height-large`, `--ds-size-icon`, `--ds-size-touch-target` |
| Khoảng cách | `--ds-space-xs`, `--ds-space-sm`, `--ds-space-md`, `--ds-space-3xl` |
| Title button | `--ds-radius-full`, `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity`, `--ds-focus-ring-width`, `--ds-focus-ring-color` |
| Chuyển động | `--ds-motion-duration-short-2`, `--ds-motion-duration-short-4`, `--ds-motion-easing-standard` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Tiêu đề là `h1` của màn | Đọc mã màn |
| Nút back, đóng, hành động có `aria-label` | Đọc mã màn |
| Title button có `aria-haspopup="dialog"` (mở sheet hoặc màn chọn) và nói rõ đang chọn gì ("Giao đến: …") | Đọc bằng screen reader |
| Mọi nút trên thanh có vùng chạm ≥ 48 | Đo trên màn |

## Do / Don't

| Do | Don't |
|---|---|
| Tiêu đề ngắn, một dòng | Tiêu đề hai dòng ở `small` |
| Back cho màn con, đóng cho màn mở dạng flow tạm (đánh giá, báo sự cố) | Cả back và đóng trên cùng một thanh |
| Tối đa 3 hành động; còn lại vào Menu | Nhồi 4+ icon |

## Usage in Product

| Màn | Phần tử | Variant |
|---|---|---|
| `F001/SCR-01` | #1 Header địa chỉ giao | `small` + title button |
| `F001/SCR-03` | #1, #2 Header trang quán | `large` → `small` khi cuộn, nút back |
| `F001/SCR-05`, `F001/SCR-06`, `F001/SCR-07` | Header màn | `small`, nút back |
| `F001/SCR-08`, `F001/SCR-09` | Header màn | `small`, nút đóng |
| `F001/SCR-10` | Header màn | `small`, nút back |

## Current Base

Nền hiện tại là Material 3: component Top app bar (small, large). Ánh xạ và số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: title button là cách dự án dùng tiêu đề chạm được (M3 không có phần này trong top app bar).

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Cao 64 (small), 152 (large), tiêu đề large `headline-medium`, nền khi cuộn `surface-container` lấy theo hiểu biết về M3.
