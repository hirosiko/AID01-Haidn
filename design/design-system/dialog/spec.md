# Dialog: component spec

Hộp thoại chặn màn để báo việc quan trọng hoặc xin xác nhận. Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [dialog.css](dialog.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| basic | Hộp thoại nhỏ giữa màn: tiêu đề, nội dung, tối đa 2–3 nút. |
| full-screen | Hộp thoại phủ hết vùng chứa, có header với nút đóng; cho nội dung dài hoặc kết quả một tác vụ. |
| scrim | Lớp nền mờ phía sau, chặn thao tác với màn bên dưới. |
| headline | Tiêu đề hộp thoại. |

## Overview

Dialog làm gián đoạn người dùng; chỉ dùng khi phải quyết định hoặc biết ngay.

| Vai trò | Variant | Ví dụ trong sản phẩm |
|---|---|---|
| Báo lỗi chặn, xin xác nhận | `basic` | Không đặt được đơn, giỏ có quán khác, món hết, đơn bị huỷ, quá hạn |
| Kết quả tác vụ, xem nội dung lớn | `fullscreen` | Kết quả báo sự cố, xem ảnh giao hàng |

- Không dùng khi: thông báo không cần quyết định → [Snackbar](../snackbar/spec.md); chọn từ danh sách, nhập form ngắn → [Bottom sheet](../bottom-sheet/spec.md); cảnh báo thường trực trên màn → [Banner](../banner/spec.md).

## Anatomy

| # | Phần | Class | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| 1 | Scrim | `.ds-dialog__scrim` | `basic` | Phần tử riêng, ngay trước dialog |
| 2 | Container | `.ds-dialog` (`--fullscreen`) | Có | `role="dialog"` |
| 3 | Icon | `<svg class="ds-dialog__icon">` | Không | Chỉ `basic`; trên headline |
| 4 | Headline | `.ds-dialog__headline` | Không | Trong `__header` khi `fullscreen` |
| 5 | Content | `.ds-dialog__content` | Có (trừ khi dùng `__result`) | `fullscreen`: cuộn được |
| 6 | Actions | `.ds-dialog__actions` | Có ở `basic` | `basic`: `.ds-button--text`, căn phải; `fullscreen`: `.ds-button--filled.ds-button--block` |
| 7 | Header | `.ds-dialog__header` | Không | Chỉ `fullscreen`; gồm nút đóng `.ds-icon-button.ds-dialog__close`, headline, nút xác nhận `.ds-button--text.ds-dialog__confirm` (không bắt buộc) |
| 8 | Khối kết quả | `.ds-dialog__result` > `.ds-dialog__result-icon` + `.ds-dialog__result-text` | Không | Chỉ `fullscreen`; thay `__content`, căn giữa phần thân |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `basic` · `fullscreen` | `.ds-dialog` · `.ds-dialog.ds-dialog--fullscreen` | `basic` |
| `scrim` | `true` | `<div class="ds-dialog__scrim">` ngay trước dialog | `true` (basic) |
| `icon` | `true` · `false` | `<svg class="ds-dialog__icon">`; headline căn giữa khi có icon | `false` |
| `headline` | chuỗi | `.ds-dialog__headline` | – |
| `content` | chuỗi, nội dung | `.ds-dialog__content` | – |
| `actions` | 1–3 nút | `.ds-dialog__actions` chứa `.ds-button--text` (basic) | – |
| `header` | `true` · `false` | `.ds-dialog__header` (fullscreen): `__close` + headline + `__confirm` | `false` |
| `result` | `true` · `false` | `.ds-dialog__result` (fullscreen) thay `__content` | `false` |
| `status` | `none` · `error` · `success` · `warning` | `.is-error` `.is-success` `.is-warning` trên `__icon` (basic); `__result-icon` (fullscreen) chỉ có `none` · `success` | `none` |

Dialog nằm absolute trong vùng chứa có `position: relative`. Đánh dấu trên màn: `data-ds="dialog"`.

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Mở (`open`) | màn chèn scrim + dialog | Hiện với chuyển động `--ds-motion-duration-medium-2`, `--ds-motion-easing-emphasized-decelerate` |
| Đóng | màn gỡ phần tử | – |

Status của icon (trục `status`, không phải state tương tác):

| Status | Cách bật | Thay đổi |
|---|---|---|
| `none` | mặc định | `__icon` màu `secondary`; `__result-icon` nền `primary-container`, icon `primary` |
| `error` | `.is-error` trên `__icon` | Icon màu `on-error-container` |
| `success` | `.is-success` trên `__icon`, `__result-icon` | `__icon` màu `on-success-container`; `__result-icon` nền `success-container`, icon `success` |
| `warning` | `.is-warning` trên `__icon` | Icon màu `on-tertiary-container` |

Màu chữ theo status dùng cùng token với [Banner](../banner/spec.md) cùng loại.

State của nút trong dialog: theo [Button](../button/spec.md).

## Tokens

| Phần | basic | fullscreen |
|---|---|---|
| Container | `--ds-color-surface-container-high`, `--ds-color-on-surface`, `--ds-elevation-3`, `--ds-dialog-radius` | `--ds-color-surface`, `--ds-elevation-0`, `--ds-radius-none` |
| Headline | `--ds-type-headline-small`, `--ds-type-headline-small-tracking`, `--ds-color-on-surface` | `--ds-type-title-large`, `--ds-type-title-large-tracking` |
| Content | `--ds-type-body-medium`, `--ds-type-body-medium-tracking`, `--ds-color-on-surface-variant` | như basic, padding `--ds-space-2xl` |
| Icon | `--ds-size-icon`, `--ds-color-secondary`; status: `--ds-color-on-error-container`, `--ds-color-on-success-container`, `--ds-color-on-tertiary-container` | – |
| Khối kết quả | – | `--ds-dialog-result-icon-size`, `--ds-radius-full`, `--ds-color-primary-container`, `--ds-color-primary`, `--ds-color-success-container`, `--ds-color-success`, `--ds-type-title-large`, `--ds-space-3xl` |
| Scrim | `--ds-color-scrim` × `--ds-scrim-opacity` | – |
| Kích thước | `--ds-dialog-padding`, `--ds-dialog-min-width`, `--ds-dialog-max-width`, `--ds-space-2xl` (lề ngang) | `--ds-top-app-bar-height` (header), `--ds-size-safe-area-bottom` |
| Khoảng cách | `--ds-space-lg`, `--ds-space-sm` | `--ds-space-xs`, `--ds-space-lg`, `--ds-space-4xl` (quãng trượt) |
| Chuyển động | `--ds-motion-duration-short-4`, `--ds-motion-duration-medium-2`, `--ds-motion-easing-standard`, `--ds-motion-easing-emphasized-decelerate` | như basic |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| `role="dialog"` (lỗi chặn: `role="alertdialog"`), `aria-modal="true"`, `aria-labelledby` trỏ headline | Đọc mã màn |
| Mở thì focus vào dialog hoặc nút đầu; đóng thì focus về phần tử mở nó | Thao tác bằng bàn phím |
| Focus không thoát ra màn bên dưới khi dialog mở | Tab liên tục |
| Có cách đóng rõ ràng (nút hoặc chạm scrim khi không bắt buộc quyết định) | Thao tác |

## Do / Don't

| Do | Don't |
|---|---|
| Nút nói kết quả ("Huỷ đơn", "Giữ đơn") | Nút "OK" / "Huỷ" mơ hồ |
| Nội dung ngắn, một ý | Đặt form dài trong dialog basic |
| Câu chữ MSG lấy nguyên văn SRS mục 9 | Viết lại câu thông báo |
| Một dialog một lúc | Mở dialog chồng lên dialog |

## Usage in Product

| Màn | Phần tử | Variant |
|---|---|---|
| `F001/SCR-03`, `F001/SCR-04` | MSG-04 giỏ có quán khác | `basic`, 2 nút |
| `F001/SCR-05` | MSG-11, MSG-12, MSG-13, MSG-15 lỗi đặt đơn | `basic` |
| `F001/SCR-07` | MSG-19 món hết (2 nút), MSG-18, MSG-21 đơn bị huỷ, MSG-28 không huỷ được | `basic` |
| `F001/SCR-08`, `F001/SCR-09` | MSG-32 quá hạn | `basic` |
| `F001/SCR-07` | #8 Ảnh giao (chạm mở ảnh lớn) | `fullscreen` |
| `F001/SCR-09` | #7 Overlay kết quả báo sự cố | `fullscreen` |

## Current Base

Nền hiện tại là Material 3: component Dialogs (basic, full-screen). Ánh xạ và số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: không.

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Bo 28, padding 24, rộng 280–560, headline `headline-small`, nền `surface-container-high` lấy theo hiểu biết về M3.
