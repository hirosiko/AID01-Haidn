# Bottom action bar: component spec

Thanh dính đáy màn, chứa hành động chính của màn và, khi cần, lý do nút chính không bấm được. Component custom: design system nền không có thanh nào chứa nút chính dạng chữ ở đáy màn.

- Status: `beta` · Tầng: L2 Components · CSS: [bottom-action-bar.css](bottom-action-bar.css)
- Căn cứ: research [primary-action](../button/research/primary-action/README.md) (nút chính dính đáy ở các màn kết thúc bằng một hành động).

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| bottom action bar | Thanh dính đáy chứa hành động chính của màn. |
| sticky | Dính cố định ở đáy khi nội dung cuộn. |
| safe area | Phần đáy màn bị thanh home của máy che; thanh phải chừa khoảng này. |
| floating | Thanh nền trong suốt; nội dung bên trong nổi trên nội dung màn. |
| reason | Dòng chữ nói vì sao nút chính không bấm được. |

## Overview

Mỗi màn có tối đa một bottom action bar; nút chính bên trong là [Button](../button/spec.md) `filled`.

| Mục | Nội dung |
|---|---|
| Dùng khi | Màn kết thúc bằng một hành động chính phải luôn thấy (Tiếp tục, Lưu, Xác nhận, Gửi); hoặc cần một nút nổi ở đáy khi nội dung đang cuộn |
| Không dùng khi | Chỉ có icon điều hướng → thanh điều hướng của nền; hành động nằm trong nội dung → Button thường; thông báo tạm → [Snackbar](../snackbar/spec.md) |
| Vị trí | Dưới cùng màn, trên safe area; snackbar hiện phía trên thanh |
| Nội dung thêm | Thanh là khung: sản phẩm được đặt thêm nội dung riêng phía trên nút (ví dụ dòng tóm tắt) bằng item của sản phẩm, không thêm class vào component này |

## Scope

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| 3 variant `default`, `actions`, `floating` | Ẩn hiện theo hướng cuộn |
| Dòng lý do dưới nút | Nhiều hơn 2 nút |
| Chừa safe area đáy | Thanh điều hướng chính của app |
| | Nội dung gắn nghiệp vụ của sản phẩm (tóm tắt, số liệu): thuộc item của sản phẩm đặt vào thanh |

## Anatomy

| # | Phần | Class | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| 1 | Container | `.ds-bottom-action-bar` | Có | Nền `surface-container`, padding chừa safe area; ở `floating` nền trong suốt |
| 2 | Nút chính | `.ds-button.ds-button--filled.ds-button--block` | Có | Một nút filled |
| 3 | Nút phụ | `.ds-button.ds-button--outlined` | Không | Chỉ ở `actions` |
| 4 | Lý do | `.ds-bottom-action-bar__reason` | Không | Màu error, dưới nút |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `default` · `actions` · `floating` | không class · `--actions` · `--floating` | `default` |
| `fixed` | `true` · `false` | `--fixed` (đặt tuyệt đối đáy khung cha) | `false` (nằm cuối cột flex) |
| `reason` | `true` · `false` | `<p class="ds-bottom-action-bar__reason">` | `false` |

Đánh dấu trên màn: `data-ds="bottom-action-bar"`; nút bên trong mang `data-ds="button"`.

## Variants

| Variant | Gồm | Bố cục |
|---|---|---|
| `default` | Nội dung xếp dọc: (nội dung thêm của sản phẩm) + nút filled block (+ lý do) | Cột, cách nhau `--ds-space-sm` |
| `actions` | 1–2 nút ngang nhau (filled, outlined) | Hàng; mỗi nút cao bằng touch target, chia đều chiều ngang |
| `floating` | Một nút lớn nổi trên nội dung màn | Nền trong suốt, không padding trên |

## States

Thanh không có state tương tác riêng; state là của nút bên trong (xem [Button](../button/spec.md) mục States).

| Trục | Giá trị | Cách bật | Thay đổi |
|---|---|---|---|
| `reason` | `true` | nút `disabled` + `<p class="ds-bottom-action-bar__reason">` | Dòng lý do màu error, căn giữa, dưới nút |

## Tokens

| Phần | Token |
|---|---|
| Container | `--ds-color-surface-container`, `--ds-color-on-surface`, `--ds-space-md`, `--ds-space-lg`, `--ds-space-sm` |
| Lý do | `--ds-type-body-small`, `--ds-type-body-small-tracking`, `--ds-color-error` |
| Nút ở `actions` | `--ds-size-touch-target` |
| Safe area | `--ds-size-safe-area-bottom` (prototype gán theo khung máy; không gán thì tính là 0) |

## Size

| Thuộc tính | Giá trị | Token |
|---|---|---|
| Padding trên · trái phải | 12 · 16 | `--ds-space-md` · `--ds-space-lg` |
| Padding dưới | 12 + safe area | `--ds-space-md` + `--ds-size-safe-area-bottom` |
| Khoảng cách giữa các phần | 8 | `--ds-space-sm` |
| Nút ở `actions` | cao 48, chia đều chiều ngang | `--ds-size-touch-target` |
| `floating` | padding trên 0, nền trong suốt | – |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Dòng lý do gắn với nút qua `aria-describedby` | Đọc mã màn |
| Nội dung thêm phía trên nút (nếu có) đọc được cùng nút: nằm trong nhãn nút hoặc `aria-describedby` | Screen reader đọc nút chính |
| Thanh không che nội dung cuối: vùng cuộn có padding đáy bằng chiều cao thanh | Cuộn tới cuối màn |
| Thứ tự focus: nội dung màn rồi mới tới thanh | Đi bằng phím Tab |

## Do / Don't

| Do | Don't |
|---|---|
| Nói lý do ngay dưới nút khi nút không bấm được | Disabled nút mà không giải thích |
| Một nút chính; nút phụ là `outlined` | Hai nút `filled` cạnh nhau |
| Snackbar hiện phía trên thanh | Snackbar che thanh |
| Đặt nội dung riêng của sản phẩm vào thanh bằng item của sản phẩm | Thêm class nghiệp vụ vào component này |

## Usage in Product

| Màn | Phần tử | Variant | Nội dung đặt trong thanh |
|---|---|---|---|
| `F001/SCR-05` | #12 Tổng, #13 Đặt đơn | `default` | [Order summary](../../snowflake/order-summary/spec.md) phần `total` + Button |
| `F001/SCR-04` | #6 Thêm vào giỏ | `actions` (1 nút) | Button |
| `F001/SCR-06` | #7 Xác nhận địa chỉ | `actions` (1 nút) | Button |
| `F001/SCR-07` | #12 Đánh giá, Đặt lại | `actions` | 2 Button |
| `F001/SCR-08`, `F001/SCR-09`, `F001/SCR-10` | Gửi; hành động theo trạng thái đơn | `actions` | Button |
| `F001/SCR-01`, `F001/SCR-03` | #7 Thanh giỏ | `floating` | [Order summary](../../snowflake/order-summary/spec.md) phần `cart` |

## Current Base

Custom, ghép từ [Button](../button/spec.md) `filled` / `outlined` trên nền màu container. Thành phần nền tương ứng: Bottom app bar của Material 3 (chỉ chứa icon nên không dùng trực tiếp); chi tiết ở [base/material-3/README.md](../base/material-3/README.md).

## Open Questions

- Ví dụ `floating` đặt một Button `filled` `block`; Button chưa có cỡ `large`, nên chiều cao nút nổi theo cỡ mặc định của Button.
