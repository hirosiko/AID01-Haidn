# Order summary: component spec

Phần tóm tắt đơn đặt trong thanh đáy màn: dòng tổng thanh toán nằm trên nút Đặt đơn, và nút giỏ hàng nổi báo số món cùng tổng tiền. Item riêng của sản phẩm: không dùng riêng, luôn nằm trong [Bottom action bar](../../design-system/bottom-action-bar/spec.md) của core.

- Status: `beta` · Tầng: L5 Snowflakes · CSS: [order-summary.css](order-summary.css)
- Ghép từ core: [Bottom action bar](../../design-system/bottom-action-bar/spec.md) (khung chứa), [Button](../../design-system/button/spec.md) (nút chính cạnh dòng tổng), [Skeleton](../../design-system/skeleton/spec.md) (giữ chỗ khi đang tính tổng).
- Căn cứ: research [primary-action](../../design-system/button/research/primary-action/README.md) (8/10 màn checkout có nút chính dính đáy kèm tổng tiền); component list F001 hàng "Nút hành động dính đáy", "Thanh giỏ".

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| order summary | Thông tin tóm tắt của giỏ hoặc đơn, hiện ở đáy màn. |
| total | Dòng tổng thanh toán: nhãn bên trái, số tiền bên phải. |
| cart | Nút giỏ hàng nổi: số món, tên quán, tổng tiền; bấm để mở giỏ. |
| count | Số món trong giỏ, hiện trong một ô tròn ở đầu nút giỏ. |

## Overview

Order summary có hai phần độc lập, mỗi màn dùng một phần.

| Mục | Nội dung |
|---|---|
| Dùng `total` khi | Màn có nút chính tạo đơn và người dùng cần thấy tổng tiền cùng lúc với nút |
| Dùng `cart` khi | Giỏ đã có món và người dùng đang xem danh sách (trang chủ, trang quán) |
| Không dùng khi | Thanh chỉ có nút, không có số tiền → chỉ dùng Bottom action bar và Button; chi tiết từng khoản phí → nội dung màn, không đặt trong thanh |
| Vị trí | `total`: trong Bottom action bar `default`, phía trên nút. `cart`: trong Bottom action bar `floating` |

## Scope

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| Dòng tổng và state đang tính tổng | Khung thanh, vị trí dính đáy, safe area, dòng lý do: thuộc Bottom action bar |
| Nút giỏ hàng với 4 state tương tác | Nút Đặt đơn: là Button của core |
| | Bảng chi tiết phí, mã giảm giá |

## Anatomy

| # | Phần | Class | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| 1 | Dòng tổng | `.ds-order-summary__total` | Phần `total` | Hàng ngang, nhãn trái, giá trị phải |
| 2 | Nhãn tổng | `.ds-order-summary__total-label` | Có trong `total` | body-large, màu `on-surface-variant` |
| 3 | Giá trị tổng | `.ds-order-summary__total-value` | Có trong `total` | title-large |
| 4 | Skeleton | `<span class="ds-skeleton">` trong `__total`, sau nhãn | Khi đang tính tổng | Đứng đúng chỗ giá trị |
| 5 | Nút giỏ | `button.ds-order-summary__cart` | Phần `cart` | Nền primary, bo `radius-lg`, có bóng |
| 6 | Nhãn giỏ | `.ds-order-summary__cart-label` | Có trong `cart` | Chứa số món và tên quán |
| 7 | Số món | `.ds-order-summary__count` | Có trong `cart` | Ô tròn đảo màu, nằm trong nhãn giỏ |
| 8 | Tổng tiền giỏ | `.ds-order-summary__cart-value` | Có trong `cart` | title-medium |
| 9 | Icon | `<svg class="ds-order-summary__cart-icon">` | Không | Mũi tên cuối nút |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `totalLoading` | `true` · `false` | `.is-loading` trên `__total`, đặt `<span class="ds-skeleton">` trong `__total` sau nhãn | `false` |
| `hasIcon` | `true` · `false` | có hay không `<svg class="ds-order-summary__cart-icon">` trong `__cart` | `false` |

Đánh dấu trên màn: `data-ds="order-summary"` trên `__total` hoặc `__cart`; thanh bọc ngoài mang `data-ds="bottom-action-bar"`.

## Variants

Không có variant. Hai phần `total` và `cart` là hai cấu trúc riêng, không thay nhau trên cùng một màn.

| Phần | Gồm | Đặt trong | Dùng ở |
|---|---|---|---|
| `total` | Nhãn + giá trị (hoặc skeleton) | Bottom action bar `default`, trên Button `filled` `block` | Giỏ hàng (Đặt đơn) |
| `cart` | Số món + tên quán + tổng tiền (+ icon) | Bottom action bar `floating` | Thanh giỏ ở trang chủ, trang quán |

## States

| Trục | Giá trị | Cách bật | Thay đổi |
|---|---|---|---|
| `totalLoading` | `true` | `.is-loading` trên `__total` + Skeleton | Giá trị ẩn hẳn, skeleton đứng đúng chỗ giá trị; nút chính của thanh `disabled` |
| `state` (của `cart`) | `default` · `hover` · `focus` · `pressed` | `:hover` `:focus-visible` `:active` · `.is-hover` `.is-focus` `.is-pressed` | State layer trên `__cart`; `focus` thêm focus ring |

- `cart` không có `disabled`: giỏ trống thì không hiện nút giỏ.
- Nút chính không bấm được vì lý do khác (quán đóng cửa…): dùng `reason` của Bottom action bar.

## Tokens

| Phần | Token |
|---|---|
| Dòng tổng | `--ds-space-md` |
| Nhãn tổng | `--ds-type-body-large`, `--ds-type-body-large-tracking`, `--ds-color-on-surface-variant` |
| Giá trị tổng | `--ds-type-title-large`, `--ds-type-title-large-tracking` |
| Skeleton dòng tổng | `--ds-size-touch-target` (rộng = × 2,5), `--ds-type-title-large-size` (cao) |
| Nút giỏ | `--ds-color-primary`, `--ds-color-on-primary`, `--ds-radius-lg`, `--ds-elevation-2`, `--ds-space-xl`, `--ds-space-md`, `--ds-size-touch-target`, `--ds-space-sm`, `--ds-type-label-large`, `--ds-type-label-large-tracking` |
| Số món | `--ds-color-on-primary`, `--ds-color-primary`, `--ds-radius-full`, `--ds-size-icon`, `--ds-space-xs`, `--ds-type-label-medium`, `--ds-type-label-medium-tracking` |
| Nhãn giỏ | `--ds-space-md` |
| Icon | `--ds-size-icon` |
| Tổng tiền giỏ | `--ds-type-title-medium`, `--ds-type-title-medium-tracking` |
| State | `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity`, `--ds-focus-ring-width`, `--ds-focus-ring-color`, `--ds-focus-ring-offset`, `--ds-motion-duration-short-2`, `--ds-motion-easing-standard` |

## Size

| Thuộc tính | Giá trị | Token |
|---|---|---|
| Khoảng cách nhãn ↔ giá trị tổng | 12 | `--ds-space-md` |
| Skeleton dòng tổng | rộng 120, cao bằng cỡ chữ title-large | `--ds-size-touch-target` × 2,5 · `--ds-type-title-large-size` |
| Nút giỏ | cao 56, full-width, bo 16, padding ngang 20 | `--ds-size-touch-target` + `--ds-space-sm` · `--ds-radius-lg` · `--ds-space-xl` |
| Số món | cao 24, rộng tối thiểu 24, bo tròn | `--ds-size-icon` · `--ds-radius-full` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Nút chính của thanh đọc được tổng tiền: trong nhãn nút hoặc `aria-describedby` trỏ tới dòng tổng | Screen reader đọc nút Đặt đơn |
| Khi đang tính tổng, dòng tổng có `aria-busy="true"`; skeleton `aria-hidden` | Đọc mã màn |
| Nút giỏ là một `<button>` có nhãn đủ nghĩa ("Xem giỏ, 3 món, 135.000đ") | Screen reader |
| Icon trong nút giỏ có `aria-hidden="true"` | Đọc mã màn |

## Do / Don't

| Do | Don't |
|---|---|
| Giữ tổng tiền thấy được cùng lúc với nút Đặt đơn | Đẩy tổng tiền vào nội dung cuộn |
| Hiện skeleton khi đang tính lại tổng | Hiện số tiền cũ trong lúc đang tính |
| Ẩn nút giỏ khi giỏ trống | Hiện nút giỏ với số món 0 |
| Đặt hai phần này trong Bottom action bar của core | Tự dựng lại khung thanh trong item này |

## Usage in Product

| Màn | Phần tử | Phần | Prototype hiện tại |
|---|---|---|---|
| `F001/SCR-05` | #12 Tổng | `total` | `.bottom-bar`, `data-m3="Bottom action bar (custom)"` |
| `F001/SCR-01`, `F001/SCR-03` | #7 Thanh giỏ | `cart` | `.cart-bar` |

## Open Questions

- Chiều cao 56 và bo 16 của nút giỏ là quyết định của dự án (theo thanh giỏ đã dựng), chưa có nguồn nền.
- Bề rộng skeleton dòng tổng tính từ `--ds-size-touch-target` × 2,5, chưa có token riêng.
- Item mới dùng ở một feature (F001) nên xếp L5; xuất hiện ở feature thứ hai thì xét promote lên L4 theo [layer-rules.md](../../design-system/layer-rules.md).
