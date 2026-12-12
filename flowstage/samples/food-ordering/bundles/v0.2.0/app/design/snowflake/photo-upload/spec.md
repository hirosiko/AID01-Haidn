# Photo upload: component spec

Lưới ô ảnh để đính kèm ảnh (đánh giá, báo sự cố): ảnh đã chọn có nút xoá, ô thêm mở nguồn ảnh, ô trống báo số ảnh còn thêm được. Component custom: design system nền không có component tải ảnh.

- Status: `beta` · Tầng: Snowflake (component nghiệp vụ) · CSS: [photo-upload.css](photo-upload.css)
- Căn cứ: component list F001 hàng "Upload ảnh" (đánh giá ≤ 3 ảnh, báo sự cố 1–3 ảnh).

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| cell | Ô chứa một ảnh đã chọn. |
| add | Ô bấm để thêm ảnh; mở [Bottom sheet](../../design-system/bottom-sheet/spec.md) chọn Camera / Thư viện. |
| slot | Ô trống viền đứt, giữ chỗ cho ảnh còn thêm được. |
| max | Số ảnh tối đa; lấy từ SRS của tính năng. |

## Overview

Người dùng thấy ngay đã có mấy ảnh và còn thêm được mấy ảnh.

| Mục | Nội dung |
|---|---|
| Dùng khi | Đính kèm ít ảnh (≤ 5) trong một form |
| Không dùng khi | Chỉ xem ảnh có sẵn → [Card](../../design-system/card/spec.md) chứa ảnh; tải file không phải ảnh → `TBD` |
| Thứ tự | Ảnh đã chọn → ô thêm → ô trống; đạt max thì ẩn ô thêm |

## Scope

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| Ô ảnh, nút xoá, ô thêm, ô trống, dòng hỗ trợ, lỗi thiếu ảnh | Sắp xếp lại ảnh, cắt ảnh, tiến độ tải lên |

## Anatomy

| # | Phần | Class | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| 1 | Container | `.ds-photo-upload` | Có | Lưới, xuống dòng |
| 2 | Ô ảnh | `.ds-photo-upload__cell` > `img` | Không | 88 × 88, bo sm |
| 3 | Nút xoá | `.ds-photo-upload__remove` > `<svg class="ds-photo-upload__remove-icon">` | Có trên mỗi ô ảnh | Góc trên phải |
| 4 | Ô thêm | `.ds-photo-upload__add` > `<svg class="ds-photo-upload__add-icon">` + chữ | Khi chưa đạt max | `<button>` |
| 5 | Ô trống | `.ds-photo-upload__slot` | Không | Trang trí |
| 6 | Dòng hỗ trợ | `.ds-photo-upload__support` | Không | "Tối đa 3 ảnh", hoặc câu lỗi |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `count` · `max` | số | số `__cell` · tổng `__cell` + `__add` + `__slot` | theo SRS |
| `error` | `true` · `false` | `.is-error` trên container | `false` |
| `disabled` | `true` · `false` | `disabled` trên `__add` | `false` |

Đánh dấu trên màn: `data-ds="photo-upload"`.

## Variants

| Variant | Gồm | Dùng ở |
|---|---|---|
| Tuỳ chọn | Ô thêm + ô trống | Ảnh đánh giá (≤ 3) |
| Bắt buộc | Như trên; thiếu ảnh khi gửi thì `.is-error` | Ảnh báo sự cố (1–3) |

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Ô thêm hover · focus · pressed | pseudo-class · `.is-hover` `.is-focus` `.is-pressed` | State layer `primary`; focus ring |
| Nút xoá hover · focus · pressed | pseudo-class · `.is-hover` `.is-focus` `.is-pressed` | State layer `inverse-on-surface`; focus ring |
| Ô thêm disabled | `disabled` · `.is-disabled` | Chữ, viền mờ theo `--ds-state-disabled-*` |
| Lỗi | `.is-error` | Viền ô thêm, ô trống và dòng hỗ trợ màu error |
| Đạt max | không có `__add` | Chỉ còn ô ảnh |

## Tokens

| Phần | Token |
|---|---|
| Ô ảnh | `--ds-radius-sm`, `--ds-color-surface-container-high` |
| Nút xoá | `--ds-color-scrim` (60%), `--ds-color-inverse-on-surface`, `--ds-radius-full`, `--ds-size-icon`, `--ds-size-icon-sm`, `--ds-space-xs`, `--ds-space-sm` (vùng chạm) |
| Ô thêm | `--ds-card-outline-width`, `--ds-color-outline`, `--ds-color-primary`, `--ds-type-label-medium`, `--ds-type-label-medium-tracking`, `--ds-size-icon`, `--ds-space-2xs`; disabled: `--ds-color-on-surface` |
| Ô trống | `--ds-color-outline-variant` |
| Lỗi | `--ds-color-error` |
| Dòng hỗ trợ | `--ds-type-body-small`, `--ds-type-body-small-tracking`, `--ds-color-on-surface-variant` |
| Container | `--ds-space-sm`, `--ds-space-lg` |
| State (ô thêm, nút xoá) | `--ds-state-*`, `--ds-focus-ring-*`, `--ds-motion-duration-short-2`, `--ds-motion-easing-standard` |

## Size

| Thuộc tính | Giá trị | Token |
|---|---|---|
| Ô (ảnh, thêm, trống) | 88 × 88 | 88px |
| Khoảng cách giữa ô | 8 | `--ds-space-sm` |
| Padding container | 8 trên dưới, 16 trái phải | `--ds-space-sm`, `--ds-space-lg` |
| Nút xoá | vẽ 24, vùng chạm 40, cách mép 4 | `--ds-size-icon`, `--ds-space-sm`, `--ds-space-xs` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Ảnh có `alt` ("Ảnh 1 đã chọn"); nút xoá có `aria-label` ("Xoá ảnh 1") | Screen reader |
| Ô thêm là `<button>` có nhãn ("Thêm ảnh, còn 2") | Screen reader |
| Ô trống mang `aria-hidden="true"` | Đọc mã màn |
| Lỗi đọc được: dòng hỗ trợ gắn `aria-describedby` vào ô thêm | Gửi form thiếu ảnh |

## Do / Don't

| Do | Don't |
|---|---|
| Hiện số ảnh còn thêm được | Để người dùng đoán giới hạn |
| Nút xoá trên mọi ô ảnh | Bắt mở ảnh rồi mới xoá được |

## Usage in Product

| Màn | Phần tử | Variant | Prototype hiện tại |
|---|---|---|---|
| `F001/SCR-08` | #5 Ảnh đánh giá (≤ 3) | Tuỳ chọn | `.photo-grid`, `.photo-cell`, `.photo-add`, `.photo-slot` |
| `F001/SCR-09` | #3 Ảnh sự cố (1–3) | Bắt buộc | như trên |

## Current Base

Custom, ghép từ [Icon button](../../design-system/icon-button/spec.md) (nút xoá) và hình của [Card](../../design-system/card/spec.md) `outlined`; ô thêm mở [Bottom sheet](../../design-system/bottom-sheet/spec.md). Nền hiện tại (Material 3) không có component tải ảnh; chi tiết ở [base/material-3/README.md](../../design-system/base/material-3/README.md).

## Open Questions

- Nền nút xoá dùng scrim 60%: độ mờ chưa có token; chưa kiểm tương phản trên ảnh sáng.
- Ô 88 × 88 là giá trị dự án đang dùng.
