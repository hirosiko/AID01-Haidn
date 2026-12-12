# Rating: component spec

Chấm điểm 1–5 sao cho quán, tài xế; hoặc hiện điểm đã chấm. Component custom: design system nền không có rating.

- Status: `beta` · Tầng: L2 Components · CSS: [rating.css](rating.css)
- Căn cứ: component list F001 hàng "Rating sao" (đánh giá quán, tài xế).

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| rating | Nhóm 5 sao để chấm hoặc hiện điểm. |
| star | Một sao, là một nút toggle; chọn sao thứ N thì sao 1..N sáng. |
| read-only | Chỉ hiện điểm, không bấm được. |

## Overview

Rating cho chấm nhanh bằng một chạm; nhận xét chi tiết đi kèm bằng chip và trường nhập.

| Mục | Nội dung |
|---|---|
| Dùng khi | Chấm mức hài lòng 1–5; hiện điểm của quán, tài xế |
| Không dùng khi | Chọn một trong vài lựa chọn có chữ → [Chip](../chip/spec.md) hoặc [Radio button](../radio-button/spec.md); thích / không thích → [Icon button](../icon-button/spec.md) toggle |
| Hành vi | Chạm sao N: điểm = N; chạm lại sao đang là điểm: giữ nguyên (luật bỏ chọn, nếu có, lấy từ SRS) |

## Scope

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| Chấm 1–5 nguyên, cỡ md và sm, read-only kèm số điểm | Nửa sao, kéo để chấm |

## Anatomy

| # | Phần | Class | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| 1 | Container | `.ds-rating` | Có | `role="radiogroup"` khi chấm được |
| 2 | Sao | `.ds-rating__star` + SVG | Có, 5 cái | `role="radio"`, `aria-checked` |
| 3 | Số điểm | `.ds-rating__value` | Không | Chỉ ở read-only |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `value` | 0–5 | `aria-checked="true"` (hoặc `.is-selected`) trên sao 1..N | 0 |
| `size` | `md` · `sm` | không class · `--sm` (dùng được cùng `--readonly`) | `md` |
| `readonly` | `true` · `false` | `--readonly` | `false` |
| `disabled` | `true` · `false` | `disabled` trên từng sao | `false` |

Đánh dấu trên màn: `data-ds="rating"`.

## Variants

| Variant | Sao vẽ · vùng chạm | Dùng ở |
|---|---|---|
| `md` | 34 · 48 | Màn đánh giá |
| `--sm` | 28 · 40 | Khối đánh giá trong chi tiết đơn |
| `--readonly` | 18 · không bấm | Thẻ quán, thẻ đơn đã đánh giá |
| `--readonly` + `--sm` | 14 · không bấm | Điểm trong dòng chữ, cạnh nhãn nhỏ |

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Chưa chọn | mặc định | Sao màu `outline-variant` |
| Đã chọn | `aria-checked="true"` · `.is-selected` | Sao màu `--ds-color-rating` |
| Hover · Focus · Pressed | pseudo-class · `.is-hover` `.is-focus` `.is-pressed` | State layer `on-surface`; focus ring |
| Disabled | `disabled` · `.is-disabled` | Mờ theo `--ds-state-disabled-content-opacity` |

## Tokens

| Phần | Token |
|---|---|
| Sao | `--ds-color-outline-variant` (chưa chọn), `--ds-color-rating` (đã chọn), `--ds-icon-button-radius` |
| Khoảng cách | `--ds-space-xs`; read-only `--ds-space-2xs` |
| State layer | `--ds-color-on-surface`, `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity` |
| Focus ring | `--ds-focus-ring-width`, `--ds-focus-ring-color`, `--ds-focus-ring-offset` |
| Chuyển động | `--ds-motion-duration-short-2`, `--ds-motion-easing-standard` |
| Disabled | `--ds-state-disabled-content-opacity` |
| Vùng chạm | `--ds-size-touch-target` (md), `--ds-icon-button-size` (sm) |
| Sao vẽ | `--ds-rating-star-size` (md), `--ds-rating-star-size-sm` (sm), `--ds-size-icon-sm` (read-only), `--ds-type-label-large-size` (read-only + sm) |
| Số điểm | `--ds-type-label-large`, `--ds-type-label-large-tracking`, `--ds-color-on-surface` |

## Size

| Thuộc tính | Giá trị | Token |
|---|---|---|
| Vùng chạm mỗi sao (md · sm) | 48 · 40 | `--ds-size-touch-target` · `--ds-icon-button-size` |
| Sao vẽ (md · sm · read-only · read-only + sm) | 34 · 28 · 18 · 14 | `--ds-rating-star-size` · `--ds-rating-star-size-sm` · `--ds-size-icon-sm` · `--ds-type-label-large-size` |
| Khoảng cách giữa sao | 4 (read-only 2) | `--ds-space-xs` (`--ds-space-2xs`) |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Nhóm có `role="radiogroup"` và `aria-label` ("Đánh giá quán") | Screen reader |
| Mỗi sao có nhãn "N sao" | Screen reader đọc từng sao |
| Đổi điểm bằng phím mũi tên khi focus trong nhóm | Bàn phím |
| Read-only đọc thành một câu ("4 trên 5 sao") qua `aria-label` của container | Screen reader |
| Không chỉ dựa vào màu: số sao sáng thể hiện bằng hình, read-only kèm số | Xem bản đen trắng |

## Do / Don't

| Do | Don't |
|---|---|
| Vùng chạm mỗi sao ≥ 40 | Sao nhỏ sát nhau khó chạm |
| Read-only kèm số điểm | Chỉ có sao tô một phần |

## Usage in Product

| Màn | Phần tử | Variant | Prototype hiện tại |
|---|---|---|---|
| `F001/SCR-08` | #2 Đánh giá quán, #7 Đánh giá tài xế | `md` | `.stars`, `.star` (cancel-rate-report.css) |
| `F001/SCR-10` | Khối đánh giá trong chi tiết đơn | `--sm` / `--readonly` | `.stars.sm` |

## Current Base

Custom, ghép từ 5 [Icon button](../icon-button/spec.md) toggle. Thành phần nền tương ứng: Icon button (toggle) của Material 3; chi tiết ở [base/material-3/README.md](../base/material-3/README.md).

## Open Questions

- Màu sao `--ds-color-rating` là màu bổ sung của dự án, chưa có trong bảng màu thương hiệu (`TBD`).
- Luật chạm lại để bỏ chọn sao: chưa có trong SRS, lấy theo spec của bước khi chốt.
