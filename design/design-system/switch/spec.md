# Switch: component spec

Công tắc bật/tắt một thiết lập có hiệu lực ngay, không cần bấm lưu. Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng.

- Status: `beta` · Tầng: L2 Components · CSS: [switch.css](switch.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| track | Rãnh nền của công tắc. |
| handle | Nút tròn trượt trong track; to lên khi bật và khi nhấn. |
| selected | Đang bật. |

## Overview

Switch cho thiết lập bật/tắt độc lập; lựa chọn trong form gửi sau thì dùng checkbox.

| Vai trò | Ví dụ trong sản phẩm |
|---|---|
| Bật/tắt một tuỳ chọn của đơn, có mô tả | Dụng cụ ăn uống |

- Không dùng khi: lựa chọn chỉ có hiệu lực khi bấm gửi → [Checkbox](../checkbox/spec.md).

## Properties

Đánh dấu trên màn: `data-ds="switch"` (trong list item: `data-ds="list-item switch"`).

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `selected` | `true` · `false` | `aria-checked="true"` · `.is-selected` | `false` |
| `disabled` | `true` · `false` | `disabled` · `aria-disabled="true"` · `.is-disabled` | `false` |

Cấu trúc: `<button role="switch" class="ds-switch"><span class="ds-switch__handle"></span></button>`. Biến `--_handle-size` trong CSS là biến nội bộ của component, không phải token.

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Unselected | mặc định | Track `--ds-color-surface-container-highest` viền `--ds-color-outline`; handle nhỏ màu outline |
| Selected | `aria-checked="true"` · `.is-selected` | Track `--ds-color-primary`; handle to, màu `--ds-color-on-primary`, sang phải |
| Hover | `:hover` · `.is-hover` | State layer quanh handle; handle đậm hơn |
| Focus | `:focus-visible` · `.is-focus` | State layer focus-opacity + focus ring quanh track |
| Pressed | `:active` · `.is-pressed` | Handle to nhất (`--ds-switch-handle-size-pressed`) |
| Disabled | `disabled` · `.is-disabled` | Track, handle on-surface × disabled opacity |

## Tokens

| Phần | Token |
|---|---|
| Track | `--ds-switch-track-width`, `--ds-switch-track-height`, `--ds-switch-track-outline-width`, `--ds-radius-full` |
| Handle | `--ds-switch-handle-size`, `--ds-switch-handle-size-selected`, `--ds-switch-handle-size-pressed` |
| Màu | `--ds-color-surface-container-highest`, `--ds-color-outline`, `--ds-color-on-surface-variant`, `--ds-color-primary`, `--ds-color-on-primary`, `--ds-color-primary-container`; state layer và disabled `--ds-color-on-surface`; handle khi disabled đang bật `--ds-color-surface` |
| State | `--ds-selection-state-layer-size`; `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity`, `--ds-state-disabled-container-opacity`, `--ds-state-disabled-content-opacity`; `--ds-focus-ring-width`, `--ds-focus-ring-color`, `--ds-focus-ring-offset` |
| Chuyển động | `--ds-motion-duration-short-2` (cỡ handle), `--ds-motion-duration-short-4` (track, vị trí handle), `--ds-motion-easing-standard` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| `role="switch"` + `aria-checked`; nhãn là chữ của list item (`aria-labelledby`) | Đọc mã màn |
| Cả hàng list item bấm được để bật/tắt | Chạm vào chữ |
| Không chỉ dựa vào màu: vị trí handle đổi theo trạng thái | Xem 2 state |

## Do / Don't

| Do | Don't |
|---|---|
| Nhãn nói thiết lập ("Dụng cụ ăn uống"), không nói hành động ("Bật dụng cụ") | Nhãn đổi theo trạng thái |
| Hiệu lực ngay khi gạt | Gạt xong còn phải bấm Lưu |

## Usage in Product

| Màn | Phần tử | Ghi chú |
|---|---|---|
| `F001/SCR-05` | #8 Dụng cụ ăn uống | Trailing của list item two-line |

## Current Base

Nền hiện tại là Material 3: component Switch. Ánh xạ, số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: chưa dựng icon trong handle (M3 có tuỳ chọn này).

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Track 52 × 32, handle 16/24/28, viền 2.
