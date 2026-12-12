# Tabs: component spec

Chuyển giữa các nhóm nội dung cùng cấp trong một màn. Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [tabs.css](tabs.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| primary tabs | Tab chia đều chiều ngang, cho 2–4 nhóm chính. |
| scrollable | Tab rộng theo nhãn, cuộn ngang khi nhiều nhóm. |
| active indicator | Vạch dưới nhãn của tab đang chọn. |

## Overview

Tabs đổi nội dung ngay trong màn, không mở màn mới.

| Vai trò | Variant | Ví dụ trong sản phẩm |
|---|---|---|
| 2–4 nhóm cố định | `primary` (mặc định) | Lịch sử đơn: đang giao / đã xong |
| Nhiều nhóm, số lượng thay đổi | `scrollable` | Nhóm món trong trang quán |

- Không dùng khi: lọc kết quả theo nhiều tiêu chí cùng lúc → [Chip](../chip/spec.md) `filter`; chuyển giữa các khu vực chính của app → thanh điều hướng (chưa có trong design system).

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `primary` · `scrollable` | `.ds-tabs` · `+ .ds-tabs--scrollable` | `primary` |
| `tabs` | `list` (danh sách tab) | `<button class="ds-tabs__tab" role="tab"><span class="ds-tabs__label">…</span>` trong `.ds-tabs` (`role="tablist"`) | – |
| `hasIcon` | `true` · `false` | `<svg class="ds-tabs__icon">` trong label, trước chữ | `false` |
| `selected` | `1`…`n` (thứ tự tab đang chọn) | `aria-selected="true"` · `.is-selected` trên tab đó | `1` |
| `disabled` | `true` · `false` (theo từng tab) | `disabled` · `aria-disabled="true"` · `.is-disabled` | `false` |

Đánh dấu trên màn: `data-ds="tabs"`.

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Default | mặc định | Chữ `--ds-color-on-surface-variant` |
| Selected | `aria-selected="true"` · `.is-selected` | Chữ và active indicator `--ds-color-primary` |
| Hover · Focus · Pressed | `:hover` `:focus-visible` `:active` · `.is-*` | State layer theo `--ds-state-*-opacity`; focus ring |
| Disabled | `disabled` · `.is-disabled` | Chữ × `--ds-state-disabled-content-opacity` |

## Tokens

| Phần | Token |
|---|---|
| Container | `--ds-color-surface`; đường kẻ đáy `--ds-color-surface-variant`, dày `--ds-divider-thickness` |
| Nhãn | `--ds-type-title-small`, `--ds-type-title-small-tracking`; `--ds-color-on-surface-variant` · selected `--ds-color-primary` |
| Icon | `--ds-size-icon`; cách chữ `--ds-space-sm` |
| Active indicator | `--ds-color-primary`, cao `--ds-tabs-indicator-height`, bo 2 góc trên bằng chiều cao, 2 góc dưới `--ds-radius-none` |
| Kích thước | `--ds-tabs-height`, `--ds-space-lg` |
| State | `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity`, `--ds-state-disabled-content-opacity` (trên `--ds-color-on-surface`); `--ds-focus-ring-width`, `--ds-focus-ring-color` |
| Chuyển động | `--ds-motion-duration-short-2`, `--ds-motion-easing-standard` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| `role="tablist"` / `role="tab"` / `role="tabpanel"`, `aria-controls` | Đọc mã màn |
| Phím mũi tên chuyển tab | Thao tác bằng bàn phím |
| Tab đang chọn nhận biết được không chỉ bằng màu (có indicator) | Xem bản đen trắng |

## Do / Don't

| Do | Don't |
|---|---|
| Nhãn 1–2 từ | Nhãn dài bị cắt ở `primary` |
| Tabs dính dưới Top app bar khi cuộn (trang quán) | Đặt tabs giữa nội dung cuộn mất |
| `scrollable` tự cuộn tab đang chọn vào tầm nhìn | Tab đang chọn bị khuất |

## Usage in Product

| Màn | Phần tử | Variant |
|---|---|---|
| `F001/SCR-03` | #5 Thanh nhóm món, dính dưới Top app bar | `scrollable` |
| `F001/SCR-10` | #1 Tabs lịch sử đơn | `primary` |

## Current Base

Nền hiện tại là Material 3: component Tabs (primary). Ánh xạ và số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: không.

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Cao 48 (chỉ chữ), indicator 3 bo 2 góc trên, đường kẻ đáy `surface-variant` lấy theo hiểu biết về M3; lề đầu của `scrollable` (M3 có thể dùng 52) chưa xác nhận, dự án dùng 16.
