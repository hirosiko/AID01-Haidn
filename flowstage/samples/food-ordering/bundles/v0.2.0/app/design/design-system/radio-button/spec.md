# Radio button: component spec

Nút tròn để chọn đúng một lựa chọn trong một nhóm (phương thức thanh toán, lý do huỷ, tuỳ chọn món). Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng.

- Status: `beta` · Tầng: L2 Components · CSS: [radio-button.css](radio-button.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| radio group | Nhóm radio, chọn đúng một. |
| selected | Lựa chọn đang chọn trong nhóm. |

## Overview

Radio dùng khi các lựa chọn loại trừ nhau và người dùng cần thấy hết lựa chọn cùng lúc.

| Vai trò | Ví dụ trong sản phẩm |
|---|---|
| Chọn một trong danh sách có mô tả | Thanh toán, lý do huỷ, loại sự cố |
| Chọn một tuỳ chọn bắt buộc của món | Nhóm chọn 1 (size, mức đường) |

- Không dùng khi: chọn nhiều → [Checkbox](../checkbox/spec.md); 2–4 lựa chọn ngắn nằm ngang → [Chip](../chip/spec.md) filter chọn một; danh sách dài > 7 → [Menu](../menu/spec.md).

## Properties

Đánh dấu trên màn: `data-ds="radio-button"` (trong list item: `data-ds="list-item radio-button"`).

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `selected` | `true` · `false` | `:checked` / `aria-checked="true"` · `.is-selected` | `false` |
| `disabled` | `true` · `false` | `disabled` · `aria-disabled="true"` · `.is-disabled` | `false` |
| `tag` | `native` · `custom` | `<input type="radio" class="ds-radio-button">` hoặc `<span role="radio" class="ds-radio-button">` | `native` |

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Unselected | mặc định | Viền `--ds-color-on-surface-variant` |
| Selected | `:checked` · `.is-selected` | Viền và chấm giữa `--ds-color-primary` |
| Hover, Focus, Pressed | `:hover`/`:focus-visible`/`:active` · `.is-*` | State layer 40px tròn |
| Disabled | `disabled` · `.is-disabled` | Viền, chấm on-surface × disabled-content-opacity |

## Tokens

| Phần | Token |
|---|---|
| Kích thước | `--ds-radio-size`, `--ds-radio-dot-size`, `--ds-radio-outline-width`, `--ds-selection-state-layer-size` |
| Hình | `--ds-radius-full` |
| Màu | `--ds-color-on-surface-variant`, `--ds-color-primary`, `--ds-color-on-surface` (state layer) |
| State | `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity`, `--ds-state-disabled-content-opacity`; `--ds-focus-ring-width`, `--ds-focus-ring-color`, `--ds-focus-ring-offset` (cộng `--ds-space-xs`) |
| Chuyển động | `--ds-motion-duration-short-2` (state layer), `--ds-motion-duration-short-3` (chấm giữa), `--ds-motion-easing-standard` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Nhóm có `role="radiogroup"` (hoặc `<fieldset>`) và tên nhóm | Đọc mã màn |
| Cả hàng chạm được: `<label>` hoặc list item bấm được bọc radio | Chạm vào chữ |
| Mũi tên bàn phím chuyển lựa chọn trong nhóm (native radio có sẵn) | Tab vào nhóm, bấm mũi tên |

## Do / Don't

| Do | Don't |
|---|---|
| Chọn sẵn lựa chọn mặc định khi nghiệp vụ có mặc định | Chọn sẵn khi nghiệp vụ bắt người dùng tự chọn |
| Lựa chọn không khả dụng: disabled + lý do ở supporting text | Ẩn lựa chọn không khả dụng |

## Usage in Product

| Màn | Phần tử | Ghi chú |
|---|---|---|
| `F001/SCR-04` | #2 Nhóm chọn 1 | Trong list item, leading |
| `F001/SCR-05` | Sheet chọn thanh toán (#11) | Trong list item, leading |
| `F001/SCR-07` | Sheet lý do huỷ | Trong list item, leading |
| `F001/SCR-09` | #1 Loại sự cố | Trong list item two-line |

## Current Base

Nền hiện tại là Material 3: component Radio button. Ánh xạ, số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: không.

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Ô 20, chấm 10, viền 2, state layer 40.
