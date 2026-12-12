# Checkbox: component spec

Ô chọn để bật/tắt một lựa chọn độc lập hoặc chọn nhiều mục trong nhóm. Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng.

- Status: `beta` · Tầng: L2 Components · CSS: [checkbox.css](checkbox.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| checked | Đã chọn. |
| indeterminate | Một phần mục con đã chọn (ô cha của nhóm). |
| state layer | Vòng tròn mờ quanh ô khi hover, focus, pressed. |

## Overview

Checkbox cho lựa chọn chọn nhiều; chọn một trong nhóm dùng radio button.

| Vai trò | Ví dụ trong sản phẩm |
|---|---|
| Chọn nhiều tuỳ chọn trong nhóm | Nhóm chọn nhiều của món, checklist món bị sự cố |
| Bật một lựa chọn kèm form | "Lưu địa chỉ" khi đặt tên địa chỉ |

- Không dùng khi: chọn một trong nhóm → [Radio button](../radio-button/spec.md); bật/tắt có hiệu lực ngay → [Switch](../switch/spec.md).

## Properties

Đánh dấu trên màn: `data-ds="checkbox"` (trong list item: `data-ds="list-item checkbox"`).

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `checked` | `true` · `false` · `mixed` | `:checked` / `aria-checked` · `.is-selected` · `.is-indeterminate` | `false` |
| `status` | `none` · `error` | `aria-invalid="true"` · `.is-error` | `none` |
| `disabled` | `true` · `false` | `disabled` · `aria-disabled="true"` · `.is-disabled` | `false` |
| `tag` | `native` · `custom` | `<input type="checkbox" class="ds-checkbox">` hoặc `<button role="checkbox" class="ds-checkbox">` | `native` |

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Unchecked | mặc định | Viền `--ds-color-on-surface-variant` |
| Checked | `:checked` · `.is-selected` | Nền `--ds-color-primary`, dấu chọn `--ds-color-on-primary` |
| Indeterminate | `:indeterminate` · `.is-indeterminate` | Nền primary, gạch ngang |
| Hover, Focus, Pressed | `:hover`/`:focus-visible`/`:active` · `.is-*` | State layer 40px tròn, màu on-surface (chưa chọn) hoặc primary (đã chọn) |
| Error (`status=error`) | `aria-invalid="true"` · `.is-error` | Viền `--ds-color-error`; khi checked hoặc indeterminate nền `--ds-color-error`, dấu `--ds-color-on-error` |
| Disabled | `disabled` · `aria-disabled="true"` · `.is-disabled` | Viền on-surface × disabled-content-opacity; khi checked hoặc indeterminate nền on-surface × disabled-content-opacity, dấu `--ds-color-surface`; không có state layer |

## Tokens

| Phần | Token |
|---|---|
| Kích thước | `--ds-checkbox-size`, `--ds-selection-state-layer-size`, `--ds-checkbox-outline-width` |
| Hình | `--ds-checkbox-radius`; state layer `--ds-radius-full` |
| Dấu chọn | nét dày `--ds-space-2xs` |
| Màu | `--ds-color-on-surface-variant`, `--ds-color-primary`, `--ds-color-on-primary`, `--ds-color-error`, `--ds-color-on-error`; state layer và disabled `--ds-color-on-surface`; dấu khi disabled `--ds-color-surface` |
| State | `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity`, `--ds-state-disabled-content-opacity`; `--ds-focus-ring-width`, `--ds-focus-ring-color`, `--ds-focus-ring-offset` (cộng `--ds-space-xs`) |
| Chuyển động | `--ds-motion-duration-short-2`, `--ds-motion-easing-standard` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Có nhãn: `<label>` bọc ô và chữ (thường là cả list item) để chạm cả hàng | Đọc mã màn |
| Vùng chạm ≥ 48: ô 18 + margin đến 40 + padding hàng | Đo trên màn |
| Nhóm chọn nhiều có tiêu đề nhóm và giới hạn số chọn đọc được | Đọc screen reader |

## Do / Don't

| Do | Don't |
|---|---|
| Nhãn nói rõ điều được chọn | Checkbox không nhãn |
| Đạt giới hạn chọn thì disable ô chưa chọn | Cho chọn quá giới hạn rồi báo lỗi |

## Usage in Product

| Màn | Phần tử | Ghi chú |
|---|---|---|
| `F001/SCR-04` | #3 Nhóm chọn nhiều | Trong list item, leading |
| `F001/SCR-06` | #6 Chọn tên địa chỉ | Kèm Chip filter chọn một |
| `F001/SCR-09` | #2 Checklist món | Trong list item, kèm Quantity stepper |

## Current Base

Nền hiện tại là Material 3: component Checkbox. Ánh xạ, số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: không.

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Ô 18, bo 2, viền 2, state layer 40.
