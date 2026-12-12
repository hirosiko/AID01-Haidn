# Card: component spec

Khối chứa nội dung và hành động về một đối tượng (quán, đơn, tài xế, số tiền hoàn). Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [card.css](card.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| variant | Cách tách card khỏi nền: filled (nền đậm hơn), elevated (bóng), outlined (viền). |
| media | Ảnh hoặc bản đồ ở đầu card. |
| interactive card | Cả card bấm được, mở chi tiết. |

## Overview

Card gom một đối tượng thành một khối để quét mắt; danh sách dài đồng nhất thì dùng list item thay vì card.

| Vai trò | Variant | Ví dụ trong sản phẩm |
|---|---|---|
| Đối tượng trong danh sách có thể bấm mở | `outlined` | Thẻ quán, thẻ đơn, card tài xế, card Giao đến |
| Khối thông tin nổi trên nền | `filled` | Card số tiền hoàn, gợi ý bỏ phí đơn nhỏ |
| Thẻ trong carousel cần tách khỏi nền | `elevated` | Thẻ Đặt lại |

- Không dùng khi: báo trạng thái, cảnh báo của cả màn → [Banner](../banner/spec.md) (custom, dựng từ card filled); danh sách đồng nhất → [List item](../list-item/spec.md).

## Properties

Đánh dấu trên màn: `data-ds="card"`.

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `filled` · `elevated` · `outlined` | `.ds-card--<variant>` | `filled` |
| `interactive` | `true` · `false` | thẻ `<button>`/`<a>` hoặc `.ds-card--interactive` | `false` |
| `parts` | `media` · `body` · `title` · `text` · `actions` (ghép nhiều phần, cách nhau bằng dấu phẩy) | `.ds-card__media`, `__body`, `__title`, `__text`, `__actions` | `body` |

- Media: tỉ lệ mặc định 16:9 (`--ds-card-media-aspect-ratio`), ảnh cắt theo `object-fit: cover`; chưa có ảnh thì hiện nền giữ chỗ `--ds-color-surface-container-high`.
| `disabled` | `true` · `false` | `disabled` · `.is-disabled` | `false` |

## States

Chỉ card bấm được mới có state tương tác.

| State | Cách bật | Thay đổi |
|---|---|---|
| Default | mặc định | Màu theo variant |
| Hover | `:hover` · `.is-hover` | State layer on-surface × hover-opacity; elevated lên `--ds-elevation-2` |
| Focus | `:focus-visible` · `.is-focus` | State layer focus-opacity + focus ring |
| Pressed | `:active` · `.is-pressed` | State layer pressed-opacity |
| Disabled | `disabled` · `aria-disabled="true"` · `.is-disabled` | Nội dung (kể cả text) on-surface × disabled-content-opacity, mất bóng; nền filled, elevated là on-surface × disabled-container-opacity; outlined giữ nền, viền mờ |

## Tokens

| Phần | filled | elevated | outlined |
|---|---|---|---|
| Nền | `--ds-color-surface-container-highest` | `--ds-color-surface-container-low` | `--ds-color-surface` |
| Viền, bóng | – | `--ds-elevation-1` | `--ds-color-outline-variant`, `--ds-card-outline-width` |
| Chữ | `--ds-color-on-surface`; phụ `--ds-color-on-surface-variant` | như filled | như filled |

| Nhóm | Token |
|---|---|
| Kích thước | `--ds-card-padding`, `--ds-space-xs`, `--ds-space-sm` |
| Media | `--ds-card-media-aspect-ratio`, nền giữ chỗ `--ds-color-surface-container-high` |
| Hình | `--ds-card-radius` |
| Chữ | `--ds-type-title-medium`, `--ds-type-title-medium-tracking` (title); `--ds-type-body-medium`, `--ds-type-body-medium-tracking` (text) |
| State layer | `--ds-color-on-surface`, `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity`, `--ds-elevation-2` (elevated hover) |
| Focus ring | `--ds-focus-ring-width`, `--ds-focus-ring-color`, `--ds-focus-ring-offset` |
| Disabled | `--ds-state-disabled-container-opacity`, `--ds-state-disabled-content-opacity`, `--ds-color-outline` (viền outlined) |
| Chuyển động | `--ds-motion-duration-short-2`, `--ds-motion-easing-standard` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Card bấm được là một `<button>`/`<a>`; bên trong không lồng thêm nút cùng hành động | Đọc mã màn |
| Card có nút riêng (Gọi, Nhắn tin) thì card không bấm được cả khối | Đọc mã màn |
| Viền outlined tương phản ≥ 3:1 với nền khi card là vùng bấm duy nhất | Đo màu |

## Do / Don't

| Do | Don't |
|---|---|
| Một card một đối tượng | Gom nhiều đối tượng không liên quan vào một card |
| Giữ cùng variant cho các card cùng loại trong một danh sách | Trộn filled và outlined trong một danh sách |
| Dùng card filled làm nền cho Banner custom | Dùng màu error, tertiary trực tiếp cho card thường |

## Usage in Product

| Màn | Phần tử | Variant |
|---|---|---|
| `F001/SCR-01` | #4 Thẻ Đặt lại · #5 Thẻ quán | `elevated` · `outlined` |
| `F001/SCR-02` | #5 Kết quả tìm nhóm theo quán | `outlined` |
| `F001/SCR-05` | #1 Giao đến · #10 Gợi ý bỏ phí đơn nhỏ | `outlined` · `filled` |
| `F001/SCR-07` | #5 Card tài xế · #8 Ảnh giao | `outlined` |
| `F001/SCR-08` | #6 Gợi ý báo sự cố | `filled` |
| `F001/SCR-09` | #5 Card số tiền hoàn | `filled` |
| `F001/SCR-10` | #2 Thẻ đơn | `outlined`, interactive |

## Current Base

Nền hiện tại là Material 3: component Cards. Ánh xạ, số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: không.

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Bo góc 12, padding 16, màu nền 3 variant.
