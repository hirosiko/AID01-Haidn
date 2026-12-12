# Chip: component spec

Nút nhỏ dạng viên dùng để lọc, chọn nhanh, gợi ý hoặc hiện mục đã nhập. Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [chip.css](chip.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| assist chip | Gợi ý một hành động liên quan nội dung (tìm lại từ khoá gần đây). |
| filter chip | Chip chọn/bỏ chọn để lọc hoặc chọn giá trị; đã chọn thì có dấu chọn. |
| suggestion chip | Gợi ý nội dung người dùng có thể gửi (tin nhắn nhanh). |
| input chip | Mục người dùng đã nhập, có nút xoá. |
| chip set | Hàng chip; xuống dòng hoặc cuộn ngang. |

## Overview

Chip luôn đi thành nhóm; một chip lẻ có hành động rõ thì dùng button.

| Vai trò | Variant | Ví dụ trong sản phẩm |
|---|---|---|
| Lọc kết quả, chọn nhiều giá trị | `filter` | Chips lọc, chip nhãn đánh giá |
| Chọn một giá trị trong vài giá trị | `filter` (chọn một, như radio) | Tên địa chỉ, mức tip |
| Gợi ý từ khoá, hành động nhanh | `assist` | Chips tìm gần đây |
| Câu soạn sẵn để gửi | `suggestion` | Tin nhắn nhanh cho tài xế |
| Mục đã nhập, xoá được | `input` | Chưa dùng |
| Mở menu sắp xếp | `filter` + icon mũi tên cuối | Sắp xếp |

- Không dùng khi: hành động chính → [Button](../button/spec.md); nhãn trạng thái không bấm được → [Tag](../tag/spec.md).

## Properties

Đánh dấu trên màn: `data-ds="chip"`.

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `default` · `assist` · `filter` · `suggestion` · `input` | không class (viền, chữ on-surface-variant) · `.ds-chip--<variant>` | `default` |
| `elevated` | `true` · `false` | `.ds-chip--elevated` (assist, suggestion) | `false` |
| `selected` | `true` · `false`; chỉ ở `filter` và `suggestion`, chip không variant, `assist`, `input` không hỗ trợ | `aria-pressed="true"` (chọn nhiều) · `aria-checked="true"` + `role="radio"` (chọn một) · `.is-selected` | `false` |
| `icon` | `true` · `false` | `<svg class="ds-chip__icon">` đầu chip | `false` |
| `check` | `true` · `false`; chỉ ở `filter` | `<svg class="ds-chip__check">` đầu chip, chỉ hiện khi selected | `false` |
| `trailing-icon` | `true` · `false`; chỉ ở `filter` mở menu | `<svg class="ds-chip__trailing-icon">` cuối chip | `false` |
| `remove` | `true` · `false`; chỉ ở `input` | `<button class="ds-chip__remove">` cuối chip | `false` |
| `disabled` | `true` · `false` | `disabled` · `.is-disabled`; input chip: `.is-disabled` trên chip + `disabled` trên nút remove | `false` |
| `group` | `wrap` · `scroll` | `.ds-chip-set` · `.ds-chip-set--scroll` | `wrap` |

- Thẻ chứa: chip là `<button class="ds-chip">`. Riêng input chip là `<span class="ds-chip ds-chip--input">` chứa nhãn và nút `<button class="ds-chip__remove">`, vì nút không lồng được trong nút.
- Selected chỉ có ở `filter` và `suggestion`; `default`, `assist`, `input` không có state selected.

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Default | mặc định | Viền `--ds-color-outline` |
| Hover | `:hover` · `.is-hover` | State layer hover-opacity |
| Focus | `:focus-visible` · `.is-focus` | State layer focus-opacity + focus ring |
| Pressed | `:active` · `.is-pressed` | State layer pressed-opacity |
| Selected | `aria-pressed`/`aria-checked="true"` · `.is-selected` | Bỏ viền, nền `--ds-color-secondary-container`, hiện dấu chọn |
| Disabled | `disabled` · `.is-disabled` | Viền on-surface × disabled-container-opacity, chữ × disabled-content-opacity; selected hoặc elevated: bỏ viền, bóng, nền on-surface × disabled-container-opacity |

## Tokens

| Phần | Token |
|---|---|
| Viền | `--ds-color-outline`, `--ds-chip-outline-width` |
| Chữ | `--ds-type-label-large`, `--ds-type-label-large-tracking`; filter `--ds-color-on-surface-variant`, assist/suggestion `--ds-color-on-surface` |
| Icon đầu assist | `--ds-color-primary` |
| Selected | `--ds-color-secondary-container`, `--ds-color-on-secondary-container` |
| Elevated | `--ds-color-surface-container-low`, `--ds-elevation-1` |
| Kích thước | `--ds-chip-height`, `--ds-chip-padding-x`, `--ds-chip-padding-x-with-icon`, `--ds-chip-icon-size`, `--ds-space-sm` |
| Hình | `--ds-chip-radius`; nút remove `--ds-radius-full` |
| State layer | `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity` |
| Focus ring | `--ds-focus-ring-width`, `--ds-focus-ring-color`, `--ds-focus-ring-offset` |
| Disabled | `--ds-state-disabled-container-opacity`, `--ds-state-disabled-content-opacity` |
| Chuyển động | `--ds-motion-duration-short-2`, `--ds-motion-easing-standard` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Filter chọn nhiều: `aria-pressed`; chọn một: nhóm `role="radiogroup"`, mỗi chip `role="radio"` + `aria-checked` | Đọc mã màn |
| Chip cao 32: hàng chip cách nhau ≥ 8 và có vùng chạm ≥ 48 theo chiều cao bằng padding hàng | Đo trên màn |
| Nút xoá của input chip có `aria-label="Xoá <tên>"` | Đọc mã màn |

## Do / Don't

| Do | Don't |
|---|---|
| Nhãn 1–3 từ | Câu dài trong chip |
| Dấu chọn để báo đã chọn, không chỉ đổi màu | Chỉ đổi màu nền khi chọn |
| Hàng chip dài thì cuộn ngang (`--scroll`) | Ép chip xuống 3–4 dòng ở đầu màn |

## Usage in Product

| Màn | Phần tử | Variant |
|---|---|---|
| `F001/SCR-02` | #2 Chips tìm gần đây · #3 Chips lọc · #4 Sắp xếp | `assist` · `filter` · `filter` + mũi tên, mở Menu |
| `F001/SCR-06` | #6 Tên địa chỉ | `filter` chọn một |
| `F001/SCR-07` | #6 Tin nhắn nhanh trong sheet nhắn tin | `suggestion` |
| `F001/SCR-08` | #3, #7 Chip nhãn đánh giá · #8 Mức tip | `filter` chọn nhiều · `filter` chọn một |

## Current Base

Nền hiện tại là Material 3: component Chips (assist, filter, input, suggestion). Ánh xạ, số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: filter chip dùng chọn một (như radio) là cách dùng của dự án; M3 mô tả filter chip chủ yếu chọn nhiều.

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Cao 32, bo 8, viền dùng `outline` hay `outline-variant`, padding 16/8.
