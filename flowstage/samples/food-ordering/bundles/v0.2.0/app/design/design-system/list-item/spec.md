# List item: component spec

Một hàng trong danh sách: dòng chọn (địa chỉ, thanh toán), dòng món, dòng phí, dòng lựa chọn có radio, checkbox, switch. Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [list-item.css](list-item.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| one-line / two-line / three-line | Số dòng chữ của item, quyết định chiều cao tối thiểu. |
| leading | Phần đầu hàng: icon, avatar, ảnh, radio, checkbox. |
| trailing | Phần cuối hàng: chữ phụ, icon, chevron, switch, icon button. |
| overline | Dòng chữ nhỏ phía trên headline. |
| headline | Dòng chữ chính. |
| supporting text | Dòng chữ phụ dưới headline. |
| subheader | Tiêu đề nhóm trong danh sách. |
| expandable | Item mở rộng được, nội dung chi tiết hiện ngay dưới. |
| inline error | Lỗi gắn với một item: supporting text màu lỗi hoặc dòng lỗi riêng ngay dưới item. |

## Overview

List item dùng cho dữ liệu cùng loại xếp dọc; mỗi item một đối tượng hoặc một lựa chọn.

| Vai trò | Dạng | Ví dụ trong sản phẩm |
|---|---|---|
| Dòng chọn mở màn/sheet khác | two-line, trailing chevron | Giao đến, Người nhận, Thanh toán |
| Dòng món trong giỏ, trong quán | three-line, leading hoặc trailing ảnh | Dòng món (kèm Quantity stepper) |
| Dòng phí, tiền hoàn | one-line, trailing chữ | Bảng phí, khối tiền hoàn |
| Một lựa chọn trong nhóm | leading radio hoặc checkbox | Lý do huỷ, nhóm tuỳ chọn món, thanh toán |
| Bật/tắt có mô tả | trailing switch | Dụng cụ ăn uống |
| Chi tiết gập/mở | expandable | Chi tiết đơn |
| Danh sách có thao tác | trailing icon button | Địa chỉ đã lưu (menu thêm) |

- Không dùng khi: đối tượng cần ảnh lớn, nhiều hành động → [Card](../card/spec.md).

## Properties

Đánh dấu trên màn: `data-ds="list-item"`; item có control thì thêm tên control: `data-ds="list-item radio-button"`.

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `lines` | `one-line` · `two-line` · `three-line` | không class · `.ds-list-item--two-line` · `--three-line` | one-line |
| `leading` | `none` · `icon` · `avatar` · `image` · `control` | không có · `__icon` · `__avatar` · `__image` · `__control` (bọc radio/checkbox) | `none` |
| Nội dung | overline · headline · supporting | `__content` > `__overline`, `__headline`, `__supporting` | headline |
| `trailing` | `none` · `text` · `icon` · `chevron` · `switch` · `icon-button` | không có · `__trailing` > `__trailing-text` / `__icon` / `__icon` (chevron) / `.ds-switch` / `.ds-icon-button` | `none` |
| `interactive` | `true` · `false` | thẻ `<button>`, `<a>`, `<label>` hoặc `--interactive` | `false` |
| `expandable` | `true` · `false` | `--expandable` + `aria-expanded`; panel `__panel` ngay sau | `false` |
| `selected` | `true` · `false` | `aria-selected="true"` · `.is-selected` | `false` |
| `error` | `true` · `false` | `.is-error` · `aria-invalid="true"`; dòng lỗi `__error` | `false` |
| `disabled` | `true` · `false` | `disabled` · `.is-disabled` | `false` |
| Vùng chứa | – | `.ds-list`, tiêu đề nhóm `.ds-list__subheader` | – |

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Default | mặc định | – |
| Hover | `:hover` · `.is-hover` (item bấm được) | State layer on-surface × hover-opacity |
| Focus | `:focus-visible` · `.is-focus`; `<label>` bọc control: khi control bên trong `:focus-visible` | State layer focus-opacity + focus ring vẽ bên trong |
| Pressed | `:active` · `.is-pressed` | State layer pressed-opacity |
| Selected | `aria-selected="true"` · `.is-selected` | Nền `--ds-color-secondary-container`; chữ, icon, trailing `--ds-color-on-secondary-container` |
| Error | `.is-error` · `aria-invalid="true"` | Supporting text và leading icon `--ds-color-error`; item chỉ có headline thì headline màu lỗi |
| Selected + Error | cả hai cách bật trên cùng item | Nền theo Selected; supporting text, leading icon, dòng `__error` theo `--ds-color-error` (error thắng về màu nội dung) |
| Disabled | `disabled` · `.is-disabled` | Nội dung × disabled-content-opacity, không state layer |
| Expanded | `aria-expanded="true"` | Chevron xoay 180°, panel hiện |

## Tokens

| Phần | Token |
|---|---|
| Headline | `--ds-type-body-large`, `--ds-type-body-large-tracking`, `--ds-color-on-surface` |
| Supporting | `--ds-type-body-medium`, `--ds-type-body-medium-tracking`, `--ds-color-on-surface-variant` |
| Overline, trailing text | `--ds-type-label-small`, `--ds-type-label-small-tracking`, `--ds-color-on-surface-variant` |
| Subheader | `--ds-type-title-small`, `--ds-type-title-small-tracking`, `--ds-color-on-surface-variant` |
| Leading icon | `--ds-size-icon`, `--ds-color-on-surface-variant` |
| Avatar | `--ds-list-item-avatar-size`, `--ds-radius-full`, `--ds-color-primary-container`, `--ds-color-on-primary-container`, `--ds-type-title-medium`, `--ds-type-title-medium-tracking` |
| Ảnh | `--ds-list-item-image-size`, `--ds-radius-sm`, `--ds-color-surface-container-high` |
| Chiều cao | `--ds-list-item-height-one-line`, `--ds-list-item-height-two-line`, `--ds-list-item-height-three-line` |
| Khoảng cách | `--ds-list-item-padding-x`, `--ds-list-item-padding-y`, `--ds-list-item-gap`, `--ds-space-xs`, `--ds-space-sm`, `--ds-space-md`, `--ds-space-lg` |
| State layer | `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity`, `--ds-state-disabled-content-opacity` |
| Focus ring | `--ds-focus-ring-width`, `--ds-focus-ring-color` |
| Selected | `--ds-color-secondary-container`, `--ds-color-on-secondary-container` |
| Chuyển động | `--ds-motion-duration-short-2`, `--ds-motion-duration-short-4`, `--ds-motion-easing-standard` |
| Lỗi inline | `--ds-type-body-small`, `--ds-type-body-small-tracking`, `--ds-color-error`, `--ds-size-icon-sm` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Item mở màn/sheet là `<button>`/`<a>`; item có radio/checkbox là `<label>` bọc control để chạm cả hàng | Đọc mã màn |
| Item có trailing icon button thì item không bấm được cả hàng, chỉ icon button | Đọc mã màn |
| Expandable có `aria-expanded` và `aria-controls` trỏ panel | Đọc mã màn |
| Lỗi inline có ít nhất 2 dấu hiệu: màu và chữ/icon; dòng lỗi gắn `aria-describedby` | Gây lỗi, đọc screen reader |
| Chiều cao tối thiểu 56 đảm bảo vùng chạm | Đo trên màn |

## Do / Don't

| Do | Don't |
|---|---|
| Headline ngắn, chữ phụ tối đa 2 dòng ở three-line | Nhồi 3 dòng chữ phụ |
| Một loại leading trong một danh sách | Trộn avatar và icon trong cùng danh sách |
| Dòng chọn còn thiếu dữ liệu: headline màu lỗi + chữ nói việc cần làm | Chỉ đổi màu, không chữ |

## Usage in Product

| Màn | Phần tử | Dạng |
|---|---|---|
| `F001/SCR-02` | #2 Tìm gần đây (list item one-line, icon tìm) | one-line, leading icon |
| `F001/SCR-03` | #6 Dòng món | three-line, trailing ảnh + Icon button "+" |
| `F001/SCR-04` | #2 Nhóm chọn 1 · #3 Nhóm chọn nhiều | leading radio · leading checkbox |
| `F001/SCR-05` | #1 Giao đến, #2 Người nhận, #11 Thanh toán | two-line, chevron, error khi thiếu |
| `F001/SCR-05` | #3 Thời gian dự kiến · #4 Header tên quán · #5 Dòng món · #8 Dụng cụ ăn uống · #9 Bảng phí | two-line · one-line chevron · three-line · trailing switch · one-line trailing chữ |
| `F001/SCR-06` | #2 Địa chỉ đã lưu | two-line, leading icon, trailing icon button |
| `F001/SCR-07` | #5 Tài xế (trong card) · #9 Chi tiết đơn · Khối tiền hoàn | leading avatar · expandable · one-line trailing chữ |
| `F001/SCR-07` | Sheet lý do huỷ | leading radio |
| `F001/SCR-08` | #1 Header đơn | two-line, leading ảnh |
| `F001/SCR-09` | #1 Loại sự cố · #2 Checklist món | leading radio two-line · leading checkbox + Quantity stepper |

## Current Base

Nền hiện tại là Material 3: component Lists. Ánh xạ, số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: subheader, expandable và dòng lỗi `__error` là mở rộng của dự án (M3 không có accordion, không có lỗi cho list item).

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Chiều cao 56/72/88, avatar 40, ảnh 56, overline dùng label-small, subheader dùng title-small.
- Ảnh món bo `--ds-radius-sm` là lựa chọn của dự án, M3 để ảnh vuông góc.
