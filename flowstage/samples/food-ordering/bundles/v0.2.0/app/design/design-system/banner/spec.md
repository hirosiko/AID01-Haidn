# Banner: component spec

Thông báo trạng thái kéo dài, nằm trong nội dung màn (quán đóng cửa, giỏ dưới mức tối thiểu, đơn đang giao, mất mạng). Component custom: design system nền hiện tại không có banner.

- Status: `beta` · Tầng: L2 Components · CSS: [banner.css](banner.css)
- Căn cứ: component list F001 các hàng "Banner cảnh báo giỏ", "Banner đơn đang giao", "Banner trạng thái quán", "Nhắc tiền mặt", "Banner trạng thái sự cố", "Banner mất mạng".

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| banner | Khối thông báo nằm cố định trong nội dung tới khi trạng thái hết. |
| severity | Mức độ: info, warning, error, success; quyết định màu. |
| inline | Banner nằm giữa các khối nội dung, có lề và bo góc. |
| sticky | Banner dính đầu vùng nội dung, full-width, không bo. |
| action | Nút text tuỳ chọn trong banner (ví dụ "Thử lại", "Xem đơn"). |

## Overview

Banner giữ thông tin còn đúng chừng nào trạng thái còn đúng; thông báo tạm thời dùng snackbar.

| Mục | Nội dung |
|---|---|
| Dùng khi | Trạng thái ảnh hưởng tới việc người dùng làm trên màn và còn kéo dài: quán đóng, giỏ chưa đủ mức tối thiểu, đơn đang giao, nhắc chuẩn bị tiền mặt, mất mạng |
| Không dùng khi | Phản hồi tạm sau một thao tác → [Snackbar](../snackbar/spec.md); cần người dùng quyết định ngay → [Dialog](../dialog/spec.md); lỗi của một trường nhập → supporting text của trường đó |
| Số lượng | Tối đa một banner mỗi severity trên màn; banner error đứng trên |

## Scope

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| 4 severity, inline và sticky | Nút đóng banner (chưa có nhu cầu trong F001) |
| Icon, tiêu đề tuỳ chọn, câu chữ, 1 nút text | Banner có ảnh minh hoạ |

## Anatomy

| # | Phần | Class | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| 1 | Container | `.ds-banner` | Có | Màu theo severity |
| 2 | Icon | `<svg class="ds-banner__icon">` | Có | 24; icon phải hợp severity |
| 3 | Body | `.ds-banner__body` | Có | Chứa tiêu đề và câu chữ |
| 4 | Tiêu đề | `.ds-banner__title` | Không | Một dòng |
| 5 | Câu chữ | `.ds-banner__text` | Có | Câu MSG nguyên văn khi có |
| 6 | Action | `.ds-button.ds-button--text.ds-banner__action` | Không | Kế thừa màu chữ của banner |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `severity` | `neutral` · `info` · `warning` · `error` · `success` | không class · `--info` · `--warning` · `--error` · `--success` | `neutral` |
| `placement` | `inline` · `sticky` | không class · `--sticky` | `inline` |
| `title` | `true` · `false` | có `.ds-banner__title` hay không | `false` |
| `action` | `true` · `false` | có nút text `.ds-banner__action` hay không | `false` |

Đánh dấu trên màn: `data-ds="banner"`.

## Variants

| Variant | Nền · chữ | Dùng cho |
|---|---|---|
| neutral | `surface-container-high` · `on-surface` | Thông tin không có mức độ |
| `info` | `secondary-container` · `on-secondary-container` | Đơn đang giao, nhắc tiền mặt |
| `warning` | `tertiary-container` · `on-tertiary-container` | Giỏ dưới mức tối thiểu, quán sắp đóng |
| `error` | `error-container` · `on-error-container` | Quán đóng, tạm ngưng, mất mạng, sự cố bị từ chối |
| `success` | `success-container` · `on-success-container` | Sự cố đã được hoàn tiền |
| `--sticky` | như severity, full-width | Mất mạng trên màn theo dõi đơn |

## States

Banner không có state tương tác; nút action theo state của [Button](../button/spec.md). Banner hiện hay ẩn theo state nghiệp vụ của màn.

## Tokens

| Phần | Token |
|---|---|
| Container | `--ds-card-radius`, `--ds-space-md`, `--ds-space-lg`, `--ds-space-sm`; tiêu đề ↔ câu chữ `--ds-space-2xs` |
| Màu neutral | `--ds-color-surface-container-high`, `--ds-color-on-surface` |
| Màu info | `--ds-color-secondary-container`, `--ds-color-on-secondary-container` |
| Màu warning | `--ds-color-tertiary-container`, `--ds-color-on-tertiary-container` |
| Màu error | `--ds-color-error-container`, `--ds-color-on-error-container` |
| Màu success | `--ds-color-success-container`, `--ds-color-on-success-container` |
| Chữ | `--ds-type-body-medium`, `--ds-type-body-medium-tracking`; tiêu đề `--ds-type-title-small`, `--ds-type-title-small-tracking` |
| Icon | `--ds-size-icon` |
| Sticky | `--ds-radius-none` |

## Size

| Thuộc tính | Giá trị | Token |
|---|---|---|
| Lề ngoài (inline) | 8 trên dưới, 16 trái phải | `--ds-space-sm`, `--ds-space-lg` |
| Padding (inline) | 12 trên dưới, 16 trái phải | `--ds-space-md`, `--ds-space-lg` |
| Padding (sticky) | 8 trên dưới, 16 trái phải | `--ds-space-sm`, `--ds-space-lg` |
| Icon ↔ chữ | 12 | `--ds-space-md` |
| Bo góc (inline) | theo card | `--ds-card-radius` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Banner hiện ra lúc đang xem màn có `role="status"` (info, success) hoặc `role="alert"` (error, mất mạng) | Gây trạng thái, nghe screen reader |
| Không chỉ dựa vào màu: luôn có icon và câu chữ nói rõ | Xem bản đen trắng |
| Chữ đạt tương phản 4.5:1 trên nền container | Đo cặp màu container / on-container |

## Do / Don't

| Do | Don't |
|---|---|
| Dùng câu MSG nguyên văn của SRS khi có | Tự viết lại câu thông báo |
| Đặt banner sát phần nội dung bị ảnh hưởng | Xếp nhiều banner cùng severity |
| Dùng `--sticky` cho trạng thái của cả màn (mất mạng) | Dùng banner thay snackbar cho phản hồi tạm |

## Usage in Product

| Màn | Phần tử | Variant | Prototype hiện tại |
|---|---|---|---|
| `F001/SCR-05` | MSG-07 giỏ dưới mức tối thiểu; quán đóng, tạm ngưng | `warning`; `error` | `.banner`, `.banner.error`, `data-m3="Card (filled)"` |
| `F001/SCR-01` | #6 Đơn đang giao | `info` | `.banner` |
| `F001/SCR-03` | #3 Trạng thái quán (MSG-03) | `warning` / `error` | `.banner` |
| `F001/SCR-07` | #7 Nhắc tiền mặt; mất mạng (UC-05 E4) | `info`; `error` `--sticky` | `.banner`; thanh dính đầu |
| `F001/SCR-10` | #3 Trạng thái sự cố | `info` / `success` / `error` | `.info-card` |

## Current Base

Custom, ghép từ [Card](../card/spec.md) `filled` + icon + [Button](../button/spec.md) `text`. Nền hiện tại (Material 3) không có banner; chi tiết ở [base/material-3/README.md](../base/material-3/README.md).

## Open Questions

- Ánh xạ severity cho từng banner của F001 (ví dụ quán sắp đóng là warning hay error) là đề xuất, cần designer chốt khi chuyển prototype.
