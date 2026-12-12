# Text field: component spec

Ô nhập một dòng hoặc nhiều dòng chữ (ghi chú cho quán, tên người nhận, số điện thoại, mô tả sự cố). Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [text-field.css](text-field.css)
- Aliases: Input, Text input, Text area.

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| label | Tên của ô, luôn nổi trên viền trên, không biến mất khi có giá trị. |
| placeholder | Chữ ví dụ trong ô khi chưa có giá trị; không thay cho label. |
| supporting text | Dòng dưới ô: hướng dẫn, hoặc câu lỗi khi `status=error`. |
| counter | Số ký tự đã nhập trên giới hạn, nằm cuối dòng supporting. |
| `filled` | Ô đã có giá trị hay chưa; suy ra từ giá trị, không phải property. |

## Overview

Dùng khi khách phải gõ chữ hoặc số tự do. Mỗi ô có một label.

| Vai trò | Dạng | Ví dụ trong sản phẩm |
|---|---|---|
| Thông tin ngắn | `lines=single` | Tên, Số điện thoại, Chi tiết địa chỉ |
| Ghi chú, mô tả | `lines=multi` | Ghi chú cho quán, Bình luận đánh giá, Mô tả sự cố |
| Số tiền tự nhập | `lines=single`, bàn phím số | Tip tuỳ chọn |

- Không dùng khi: tìm kiếm → [Search](../search/spec.md); chọn trong danh sách có sẵn → [List item](../list-item/spec.md) kèm radio hoặc [Menu](../menu/spec.md); bật/tắt → [Switch](../switch/spec.md).

## Anatomy

| # | Part | CSS | Bắt buộc |
|---|---|---|---|
| 1 | Container (viền) | `input` hoặc `textarea` là con trực tiếp | Có |
| 2 | Label | `label`, đặt sau ô nhập trong mã | Có (ẩn hình thì dùng `aria-label`) |
| 3 | Input text, placeholder | giá trị và `placeholder` của ô | Có |
| 4 | Supporting text | `.ds-text-field__supporting` | Không |
| 5 | Counter | `.ds-text-field__counter` trong part 4 | Không |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `outlined` | `.ds-text-field` | `outlined` |
| `lines` | `single` · `multi` | `<input>` · `<textarea rows>` | `single` |
| `status` | `none` · `error` | `.is-error` hoặc `aria-invalid="true"` trên ô | `none` |
| `disabled` | `true` · `false` | `disabled` trên ô · `.is-disabled` | `false` |
| `readOnly` | `true` · `false` | `readonly` trên ô · `.is-readonly` | `false` |
| `label` | `text` | `<label>` | – (bắt buộc) |
| `placeholder` | `text` · `none` | thuộc tính `placeholder` | `none` |
| `supporting` | `text` · `none` | `.ds-text-field__supporting` | `none` |
| `showCounter` | `true` · `false` | `.ds-text-field__counter` | `false` |

Đánh dấu trên màn: `data-ds="text-field"`. Nền dưới label lấy `--ds-text-field-container-color`; ô nằm trong vùng không phải surface (bottom sheet, card) thì vùng chứa gán lại biến này.

## States

| Trục | Giá trị | Cách bật | Thay đổi |
|---|---|---|---|
| `state` | `default` | mặc định | Viền `--ds-color-outline` |
| `state` | `hover` | `:hover` · `.is-hover` | Viền `--ds-color-on-surface` |
| `state` | `focus` | `:focus` · `.is-focus` | Viền `--ds-color-primary` dày `--ds-text-field-outline-width-focus`, label màu primary; ô không đổi kích thước |
| `filled` | `false` · `true` | theo giá trị | `false` hiện placeholder (nếu có); label không đổi vị trí |
| `status` | `error` | `.is-error` | Viền, label, supporting màu `--ds-color-error`; thắng `hover`, `focus` |
| `disabled` | `true` | `disabled` · `.is-disabled` | Viền và chữ mờ theo `--ds-state-disabled-*`, không nhận focus |
| `readOnly` | `true` | `readonly` · `.is-readonly` | Viền nét đứt; focus không đổi màu viền, label (`status=error` vẫn thắng) |

- Không có `pressed`: ô nhập nhận focus ngay khi chạm.
- Tổ hợp không hỗ trợ: `disabled` cùng `status=error`; `disabled` cùng `hover`, `focus`.

## Tokens

| Phần | Token |
|---|---|
| Viền | `--ds-color-outline`, `--ds-text-field-outline-width`, `--ds-text-field-outline-width-focus`, `--ds-text-field-radius` |
| Khoảng trong | `--ds-text-field-padding-x`, `--ds-text-field-padding-y` |
| Chữ nhập | `--ds-type-body-large`, `--ds-type-body-large-tracking`, `--ds-color-on-surface`; placeholder `--ds-color-on-surface-variant` |
| Label, supporting, counter | `--ds-type-body-small`, `--ds-type-body-small-tracking`, `--ds-color-on-surface-variant`; nền label `--ds-text-field-container-color`; đệm ngang label và khoảng trên supporting `--ds-space-xs`; khoảng giữa supporting và counter `--ds-space-lg` |
| Hover | `--ds-color-on-surface` |
| Focus | `--ds-color-primary` |
| Lỗi | `--ds-color-error` |
| Disabled | `--ds-color-on-surface` × `--ds-state-disabled-container-opacity` (viền), × `--ds-state-disabled-content-opacity` (chữ, label, supporting) |
| Chuyển động | `--ds-motion-duration-short-2`, `--ds-motion-easing-standard` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Mỗi ô có label gắn bằng `for` / `id`, hoặc `aria-label` khi không hiện label | Đọc mã màn |
| Lỗi có 2 dấu hiệu: màu và câu lỗi ở supporting; ô có `aria-invalid="true"`, `aria-describedby` trỏ supporting | Gây lỗi, đọc screen reader |
| Placeholder không mang thông tin bắt buộc | Xoá placeholder, ô vẫn hiểu được |
| Ô cao tối thiểu `--ds-size-touch-target` | Đo |
| Bàn phím đúng loại: `inputmode="tel"`, `inputmode="numeric"` | Đọc mã màn |

## Do / Don't

| Do | Don't |
|---|---|
| Câu lỗi nói cách sửa, đặt ở supporting | Chỉ đổi viền sang đỏ |
| Giới hạn ký tự thì hiện counter | Chặn gõ mà không báo giới hạn |
| Ghi chú tuỳ chọn thì thêm "(không bắt buộc)" vào label | Đánh dấu bắt buộc bằng dấu `*` không giải thích |

## Usage in Product

| Màn | Ô | Dạng |
|---|---|---|
| `F001/SCR-04` | Ghi chú cho món | multi, counter |
| `F001/SCR-05` | Tên, Số điện thoại người nhận; Ghi chú cho quán | single (error ở số điện thoại); multi, counter |
| `F001/SCR-06` | Chi tiết địa chỉ, Ghi chú cho tài xế, Tên địa chỉ | single |
| `F001/SCR-07` | Tin nhắn cho tài xế; lý do huỷ "Khác" | multi |
| `F001/SCR-08` | Bình luận; Tip tuỳ chọn | multi, counter; single, error |
| `F001/SCR-09` | Mô tả sự cố | multi, counter |

## Current Base

Material 3 Text fields, kiểu outlined. Chỗ lệch: label luôn nổi (M3 cho label nằm trong ô khi trống rồi nổi lên); không dùng kiểu filled; không có leading, trailing icon; padding dọc 14 nên ô một dòng cao 54 (M3 là 56), lệch có chủ ý.

## Open Questions

- Leading / trailing icon (xoá nhanh, hiện mật khẩu): chưa có màn nào cần; thêm khi có.