# Tag: component spec

Nhãn nhỏ không bấm được, gắn trạng thái lên một mục (món "Hết món", "Đổi giá"; đơn "Đang giao", "Đã huỷ"). Component custom: design system nền không có tag; chip của nền là phần tử bấm được.

- Status: `beta` · Tầng: L2 Components · CSS: [tag.css](tag.css)
- Căn cứ: prototype F001 đang dùng nhãn trạng thái trên dòng món giỏ hàng và thẻ đơn lịch sử; component list F001 hàng "Thẻ đơn".

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| tag | Nhãn chữ ngắn có nền màu, chỉ để đọc. |
| tone | Mức ý nghĩa: neutral, info, success, warning, error. |
| chip | Phần tử bấm được để lọc, chọn; không phải tag. |

## Overview

Tag chỉ báo trạng thái, không nhận thao tác.

| Mục | Nội dung |
|---|---|
| Dùng khi | Gắn trạng thái ngắn (1–2 từ) lên dòng món, thẻ đơn, thẻ quán |
| Không dùng khi | Bấm để lọc, chọn → [Chip](../chip/spec.md); đếm số hoặc chấm báo mới → [Badge](../badge/spec.md); thông báo cả câu → [Banner](../banner/spec.md) |
| Số lượng | Tối đa 2 tag trên một mục |

## Scope

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| 5 tone, cỡ thường và nhỏ, icon tuỳ chọn | Tag bấm được, tag có nút xoá |

## Anatomy

| # | Phần | Class | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| 1 | Container | `span.ds-tag` | Có | Nền theo tone |
| 2 | Icon | `<svg class="ds-tag__icon">` | Không | Bằng cỡ chữ |
| 3 | Nhãn | chữ trong container | Có | 1–2 từ |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `tone` | `neutral` · `info` · `success` · `warning` · `error` | không class · `--info` · `--success` · `--warning` · `--error` | `neutral` |
| `size` | `default` · `sm` | không class · `--sm` | `default` |
| `icon` | `true` · `false` | `<svg class="ds-tag__icon">` đầu tag | `false` |

Đánh dấu trên màn: `data-ds="tag"`.

## Variants

| Tone | Nền · chữ | Ví dụ |
|---|---|---|
| neutral | `surface-container-high` · `on-surface-variant` | Đã giao |
| `--info` | `primary-container` · `on-primary-container` | Đang giao |
| `--success` | `success-container` · `on-success-container` | Đã hoàn tiền |
| `--warning` | `tertiary-container` · `on-tertiary-container` | Đổi giá |
| `--error` | `error-container` · `on-error-container` | Hết món, Đã huỷ |

## States

Tag không có state tương tác.

## Tokens

| Phần | Token |
|---|---|
| Container | `--ds-radius-xs`, `--ds-space-sm` (sm: `--ds-space-xs`) |
| Màu neutral | `--ds-color-surface-container-high`, `--ds-color-on-surface-variant` |
| Màu info | `--ds-color-primary-container`, `--ds-color-on-primary-container` |
| Màu success | `--ds-color-success-container`, `--ds-color-on-success-container` |
| Màu warning | `--ds-color-tertiary-container`, `--ds-color-on-tertiary-container` |
| Màu error | `--ds-color-error-container`, `--ds-color-on-error-container` |
| Chữ | `--ds-type-label-medium`, `--ds-type-label-medium-tracking` (sm: `--ds-type-label-small`, `--ds-type-label-small-tracking`) |
| Chiều cao | `--ds-type-label-medium-line-height` (sm: `--ds-type-label-small-line-height`) |
| Icon | `--ds-type-label-medium-size` (sm: `--ds-type-label-small-size`) |

## Size

| Thuộc tính | Giá trị | Token |
|---|---|---|
| Chiều cao | 16 | `--ds-type-label-medium-line-height` |
| Padding ngang (default · sm) | 8 · 4 | `--ds-space-sm` · `--ds-space-xs` |
| Icon (default · sm) | 12 · 11 | `--ds-type-label-medium-size` · `--ds-type-label-small-size` |
| Icon ↔ chữ | 4 | `--ds-space-xs` |
| Bo góc | 4 | `--ds-radius-xs` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Chữ đạt tương phản 4.5:1 trên nền tone | Đo cặp màu container / on-container |
| Không bấm được: dùng `span`, không gắn sự kiện, không focus | Tab qua màn |
| Trạng thái nằm trong chữ, không chỉ trong màu | Xem bản đen trắng |

## Do / Don't

| Do | Don't |
|---|---|
| Nhãn 1–2 từ | Câu dài trong tag |
| Dùng tone error cho trạng thái chặn đặt (Hết món) | Dùng tag như nút |

## Usage in Product

| Màn | Phần tử | Tone | Prototype hiện tại |
|---|---|---|---|
| `F001/SCR-05` | #5 Dòng món: Hết món, Đổi giá | `--error` `--sm`, `--warning` `--sm` | `.label-tag.error`, `.label-tag.warn` |
| `F001/SCR-10` | #2 Thẻ đơn: trạng thái đơn | neutral, `--info`, `--success`, `--error` | `.status-tag`, `.status-tag.run/.ok/.err` |

## Current Base

Custom, chỉ dùng typescale label và token màu container. Nền hiện tại (Material 3) không có tag; gần nhất là Assist chip (bấm được nên không dùng); chi tiết ở [base/material-3/README.md](../base/material-3/README.md).

## Open Questions

- Ánh xạ trạng thái đơn → tone là đề xuất; danh sách trạng thái lấy từ SRS mục 4.3 khi chuyển prototype.
