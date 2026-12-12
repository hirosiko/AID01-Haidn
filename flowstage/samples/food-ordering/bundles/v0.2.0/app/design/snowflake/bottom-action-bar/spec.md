# Bottom action bar: component spec

Thanh dính đáy màn, chứa hành động chính và thông tin cần thấy ngay khi bấm (tổng tiền, lý do không bấm được). Component custom: design system nền không có thanh nào chứa tổng tiền cùng nút chính.

- Status: `beta` · Tầng: Snowflake (component nghiệp vụ) · CSS: [bottom-action-bar.css](bottom-action-bar.css)
- Căn cứ: research [primary-action](../../design-system/button/research/primary-action/README.md) (8/10 màn checkout có nút chính dính đáy kèm tổng tiền); component list F001 hàng "Nút hành động dính đáy", "Thanh giỏ", "Nút Thêm vào giỏ".

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| bottom action bar | Thanh dính đáy chứa hành động chính của màn. |
| sticky | Dính cố định ở đáy khi nội dung cuộn. |
| safe area | Phần đáy màn bị thanh home của máy che; thanh phải chừa khoảng này. |
| summary | Thanh giỏ nổi: một nút lớn tóm tắt số món và tổng tiền, bấm để mở giỏ. |
| reason | Dòng chữ nói vì sao nút chính không bấm được. |

## Overview

Mỗi màn có tối đa một bottom action bar; nút chính bên trong là [Button](../../design-system/button/spec.md) `filled`.

| Mục | Nội dung |
|---|---|
| Dùng khi | Màn kết thúc bằng một hành động chính phải luôn thấy: Đặt đơn, Thêm vào giỏ, Xác nhận địa chỉ, Gửi; hoặc tóm tắt giỏ khi đang xem quán |
| Không dùng khi | Chỉ có icon điều hướng → thanh điều hướng của nền; hành động nằm trong nội dung → Button thường; thông báo tạm → [Snackbar](../../design-system/snackbar/spec.md) |
| Vị trí | Dưới cùng màn, trên safe area; snackbar hiện phía trên thanh |

## Scope

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| 3 variant `total`, `actions`, `summary` | Ẩn hiện theo hướng cuộn |
| Dòng lý do lỗi, skeleton tổng tiền khi đang tính | Nhiều hơn 2 nút |
| Chừa safe area đáy | Thanh điều hướng chính của app |

## Anatomy

| # | Phần | Class | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| 1 | Container | `.ds-bottom-action-bar` | Có | Nền `surface-container`, padding chừa safe area |
| 2 | Dòng tổng | `.ds-bottom-action-bar__total` | `total` | Nhãn trái (`__total-label`), giá trị phải (`__total-value`) |
| 3 | Nút chính | `.ds-button.ds-button--filled.ds-button--block` | `total`, `actions` | Một nút filled |
| 4 | Nút phụ | `.ds-button.ds-button--outlined` | Không | Chỉ ở `actions` |
| 5 | Lý do | `.ds-bottom-action-bar__reason` | Không | Màu error, dưới nút |
| 6 | Nút tóm tắt | `.ds-bottom-action-bar__summary` | `summary` | Gồm `__count`, `__summary-label`, `__summary-value`, tuỳ chọn `<svg class="ds-bottom-action-bar__summary-icon">` |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `total` · `actions` · `summary` | không class (`total`) · `--actions` · `--summary` | `total` |
| `fixed` | `true` · `false` | `--fixed` (đặt tuyệt đối đáy khung cha) | `false` (nằm cuối cột flex) |
| `totalLoading` | `true` · `false` | `.is-loading` trên `__total`, đặt `<span class="ds-skeleton">` ([Skeleton](../../design-system/skeleton/spec.md)) trong `__total` sau nhãn | `false` |
| `reason` | `true` · `false` | `<p class="ds-bottom-action-bar__reason">` | `false` |

Đánh dấu trên màn: `data-ds="bottom-action-bar"`; nút bên trong mang `data-ds="button"`.

## Variants

| Variant | Gồm | Dùng ở |
|---|---|---|
| `total` | Dòng tổng + nút filled block (+ lý do) | Giỏ hàng (Đặt đơn) |
| `actions` | 1–2 nút ngang nhau (filled + outlined) | Xác nhận địa chỉ, Thêm vào giỏ, Đánh giá / Đặt lại, Gửi |
| `summary` | Nút lớn nổi, nền trong suốt | Thanh giỏ ở trang chủ, trang quán |

## States

State của thanh là state của nút bên trong (xem [Button](../../design-system/button/spec.md) mục States), cộng các state sau.

| State | Cách bật | Thay đổi |
|---|---|---|
| Đang tính tổng | `.is-loading` trên `__total` | Giá trị ẩn hẳn, skeleton đứng đúng chỗ giá trị (rộng `--ds-bottom-action-bar-total-skeleton-width`); nút disabled |
| Không bấm được có lý do | nút `disabled` + `__reason` | Dòng lý do màu error dưới nút |
| Summary hover / focus / pressed | `:hover` `:focus-visible` `:active` · `.is-hover` `.is-focus` `.is-pressed` | State layer trên `__summary` |

## Tokens

| Phần | Token |
|---|---|
| Container | `--ds-color-surface-container`, `--ds-color-on-surface`, `--ds-space-md`, `--ds-space-lg`, `--ds-space-sm` |
| Nhãn tổng · giá trị tổng | `--ds-type-body-large`, `--ds-type-body-large-tracking` + `--ds-color-on-surface-variant` · `--ds-type-title-large`, `--ds-type-title-large-tracking` |
| Skeleton dòng tổng | `--ds-bottom-action-bar-total-skeleton-width`, `--ds-type-title-large-size` (cao) |
| Lý do | `--ds-type-body-small`, `--ds-type-body-small-tracking`, `--ds-color-error` |
| Summary | `--ds-color-primary`, `--ds-color-on-primary`, `--ds-radius-lg`, `--ds-elevation-2`, `--ds-space-xl`, `--ds-type-label-large`, `--ds-type-label-large-tracking`, `--ds-type-title-medium`, `--ds-type-title-medium-tracking`; icon `--ds-size-icon` |
| Số món | `--ds-radius-full`, `--ds-size-icon`, `--ds-space-xs`, `--ds-type-label-medium`, `--ds-type-label-medium-tracking` |
| State | `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity`, `--ds-focus-ring-*`, `--ds-motion-duration-short-2`, `--ds-motion-easing-standard` |
| Nút ở `actions` | `--ds-size-touch-target` |
| Safe area | `--ds-size-safe-area-bottom` |

## Size

| Thuộc tính | Giá trị | Token |
|---|---|---|
| Padding trên · trái phải | 12 · 16 | `--ds-space-md` · `--ds-space-lg` |
| Padding dưới | 12 + safe area | `--ds-space-md` + `--ds-size-safe-area-bottom` |
| Khoảng cách dòng tổng ↔ nút ↔ lý do | 8 | `--ds-space-sm` |
| Nút chính | cao 48, full-width | `--ds-size-touch-target` |
| Summary | cao 56, bo 16, padding ngang 20 | 56px · `--ds-radius-lg` · `--ds-space-xl` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Nút chính đọc được tổng tiền trong nhãn hoặc `aria-describedby` trỏ tới dòng tổng | Screen reader đọc nút Đặt đơn |
| Dòng lý do gắn với nút qua `aria-describedby` | Đọc mã màn |
| Summary là một `<button>` có nhãn đủ nghĩa ("Xem giỏ, 2 món, 120.000 ₫") | Screen reader |
| Thanh không che nội dung cuối: vùng cuộn có padding đáy bằng chiều cao thanh | Cuộn tới cuối màn |

## Do / Don't

| Do | Don't |
|---|---|
| Nói lý do ngay dưới nút khi không đặt được | Disabled nút mà không giải thích |
| Giữ tổng tiền thấy được cùng lúc với nút | Đẩy tổng tiền vào nội dung cuộn |
| Snackbar hiện phía trên thanh | Snackbar che thanh |

## Usage in Product

| Màn | Phần tử | Variant | Prototype hiện tại |
|---|---|---|---|
| `F001/SCR-05` | #12 Tổng, #13 Đặt đơn | `total` | `.bottom-bar`, `data-m3="Bottom action bar (custom)"` |
| `F001/SCR-04` | #6 Thêm vào giỏ | `actions` (1 nút) | `.bottom-bar` |
| `F001/SCR-06` | #7 Xác nhận địa chỉ | `actions` (1 nút) | `.bottom-bar` |
| `F001/SCR-07` | #12 Đánh giá, Đặt lại | `actions` | `.action-bar` |
| `F001/SCR-08`, `F001/SCR-09`, `F001/SCR-10` | Gửi; hành động theo trạng thái đơn | `actions` | `.action-bar` |
| `F001/SCR-01`, `F001/SCR-03` | #7 Thanh giỏ | `summary` | `.cart-bar` |

## Current Base

Custom, ghép từ [Button](../../design-system/button/spec.md) `filled` / `outlined` trên nền màu container. Thành phần nền tương ứng: Bottom app bar của Material 3 (chỉ chứa icon nên không dùng trực tiếp); chi tiết ở [base/material-3/README.md](../../design-system/base/material-3/README.md).

## Open Questions

- `[THIẾU: token safe area]` Hợp đồng token chưa có `--ds-size-safe-area-bottom`; CSS dùng fallback `0px`.
- Chiều cao 56 và bo 16 của summary là quyết định của dự án (theo thanh giỏ đã dựng), chưa có nguồn nền.
