# Quantity stepper: component spec

Bộ tăng giảm số lượng món: nút −, số lượng, nút +. Component custom: design system nền không có stepper số lượng.

- Status: `beta` · Tầng: Snowflake (component nghiệp vụ) · CSS: [quantity-stepper.css](quantity-stepper.css)
- Căn cứ: component list F001 hàng "Stepper số lượng" (giỏ hàng, option sheet, dòng món, checklist món khi báo sự cố).

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| quantity stepper | Cụm nút −, số, + để đổi số lượng một món. |
| min · max | Số lượng nhỏ nhất, lớn nhất cho phép; luật cụ thể lấy từ SRS của tính năng. |
| remove | Ở mức min trong giỏ, nút − đổi thành nút xoá món (icon thùng rác). |
| touch target | Vùng chạm 48 × 48, lớn hơn phần vẽ của nút. |

## Overview

Stepper đổi số lượng tại chỗ, không mở màn mới.

| Mục | Nội dung |
|---|---|
| Dùng khi | Số lượng nhỏ, đổi từng đơn vị: món trong giỏ, trong option sheet, số món gặp sự cố |
| Không dùng khi | Nhập số lớn hoặc tự do (tiền tip tuỳ ý) → trường nhập số; chọn một trong vài mức → [Chip](../../design-system/chip/spec.md) |
| Hành vi ở min | Giỏ hàng: − thành nút xoá (`--remove`). Option sheet, checklist: − disabled |
| Hành vi ở max | + disabled |

## Scope

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| Cỡ thường (nút 32) và `--large` (nút 40) | Gõ trực tiếp số vào ô |
| Nút xoá ở min, disabled ở min/max | Nhấn giữ để tăng nhanh |

## Anatomy

| # | Phần | Class | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| 1 | Container | `.ds-quantity-stepper` | Có | Hàng ngang |
| 2 | Nút giảm | `.ds-quantity-stepper__button` | Có | Icon −; ở min trong giỏ thêm `--remove`, icon thùng rác |
| 3 | Số lượng | `.ds-quantity-stepper__value` | Có | Số nguyên |
| 4 | Nút tăng | `.ds-quantity-stepper__button` | Có | Icon + |
| 5 | Icon | `<svg class="ds-quantity-stepper__icon">` | Có | 18 (cỡ thường), 24 (`--large`). Class này là markup chính thức, không dùng class icon của màn. Nút giảm: icon trừ; nút tăng: icon cộng; nút `--remove`: icon thùng rác |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `size` | `default` · `large` | không class · `--large` | `default` |
| `atMin` | `remove` · `disabled` | nút − thêm `--remove` · `disabled` | theo màn |
| `atMax` | `disabled` | nút + `disabled` | – |

Đánh dấu trên màn: `data-ds="quantity-stepper"`.

## Variants

| Variant | Nút vẽ | Dùng ở |
|---|---|---|
| `default` | 32 × 32, icon 18 | Dòng món trong giỏ, checklist món |
| `large` | 40 × 40, icon 24 | Option sheet (chân sheet) |

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Default | mặc định | Viền `outline-variant`, icon `on-surface-variant` |
| Hover · Focus · Pressed | pseudo-class · `.is-hover` `.is-focus` `.is-pressed` | State layer theo `--ds-state-*-opacity`; focus ring |
| Remove | `--remove` trên nút − | Icon thùng rác, màu `--ds-color-error` |
| Disabled | `disabled` · `aria-disabled="true"` · `.is-disabled` | Icon on-surface 38%, viền on-surface 12% |

## Tokens

| Phần | Token |
|---|---|
| Nút | `--ds-icon-button-radius`, `--ds-icon-button-outline-width`, `--ds-color-outline-variant`, `--ds-color-on-surface-variant` |
| Nút `--large` | `--ds-icon-button-size`, `--ds-icon-button-icon-size` |
| Remove | `--ds-color-error` |
| Số | `--ds-type-title-small` (`--large`: `--ds-type-title-medium`), `--ds-color-on-surface` |
| State | `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity`, `--ds-state-disabled-*`, `--ds-focus-ring-*` |
| Vùng chạm | `--ds-size-touch-target` |

## Size

| Thuộc tính | Giá trị | Token |
|---|---|---|
| Nút vẽ (default) | 32 × 32 | 32px |
| Nút vẽ (large) | 40 × 40 | `--ds-icon-button-size` |
| Vùng chạm | 48 × 48 | `--ds-size-touch-target` |
| Margin quanh nút | 4 | `--ds-space-xs` |
| Khoảng cách nút ↔ số | 4 | `--ds-space-xs` |
| Ô số tối thiểu | 24 (large: 32) | `--ds-size-icon` · `--ds-space-3xl` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Mỗi nút có `aria-label` kèm tên món: "Giảm số lượng Trà sữa", "Xoá Trà sữa khỏi giỏ" | Screen reader |
| Số lượng đổi được đọc lại (`aria-live="polite"` trên `__value`) | Bấm +, nghe screen reader |
| Vùng chạm 48 không chồng lên nút bên cạnh | Đo trên màn |

## Do / Don't

| Do | Don't |
|---|---|
| Đổi − thành nút xoá ở min trong giỏ | Cho giảm về 0 rồi để dòng món trống |
| Disabled + khi đạt max | Ẩn nút + |
| Giữ số ở giữa, độ rộng ổn định | Để stepper co giãn khi số đổi từ 9 sang 10 |

## Usage in Product

| Màn | Phần tử | Variant, hành vi ở min | Prototype hiện tại |
|---|---|---|---|
| `F001/SCR-05` | #5 Dòng món | `default`, `--remove` | `.stepper`, `data-m3="Icon button"` |
| `F001/SCR-04` | #5 Số lượng | `large`, disabled ở min và max | `.stepper` |
| `F001/SCR-03` | #6 Dòng món (khi đã có trong giỏ) | `default` | `.stepper` |
| `F001/SCR-09` | #2 Checklist món | `default`, disabled ở min | `.issue-line` + `.stepper` |

## Current Base

Custom, ghép từ [Icon button](../../design-system/icon-button/spec.md) `outlined`. Thành phần nền tương ứng: Icon button (outlined) của Material 3; chi tiết ở [base/material-3/README.md](../../design-system/base/material-3/README.md).

## Open Questions

- Nút vẽ 32 là quyết định của dự án (gọn trong dòng món), nhỏ hơn icon button 40 của nền; vùng chạm vẫn 48.
- Min, max cụ thể của từng màn lấy từ SRS của tính năng, không ghi ở đây.
