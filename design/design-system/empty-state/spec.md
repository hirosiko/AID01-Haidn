# Empty state: component spec

Khối thay cho nội dung khi danh sách rỗng hoặc tải không được: nói vì sao trống và việc làm tiếp. Component custom: design system nền không có empty state.

- Status: `beta` · Tầng: L3 Patterns · CSS: [empty-state.css](empty-state.css)
- Căn cứ: component list F001 hàng "Empty state" (trang chủ không có quán, tìm không ra kết quả) và lịch sử đơn rỗng.

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| empty state | Khối hiện ở chỗ nội dung khi không có gì để hiện. |
| media | Icon trong vòng tròn hoặc ảnh minh hoạ ở đầu khối. |
| action | Nút đưa người dùng ra khỏi tình trạng trống (đổi địa chỉ, xoá bộ lọc, thử lại). |

## Overview

Empty state thay cả vùng nội dung, không thêm vào cạnh nội dung.

| Mục | Nội dung |
|---|---|
| Dùng khi | Danh sách, kết quả tìm, lịch sử rỗng; tải cả màn thất bại |
| Không dùng khi | Chỉ một phần nhỏ lỗi → [Banner](../banner/spec.md); phản hồi tạm → [Snackbar](../snackbar/spec.md) |
| Câu chữ | Câu MSG nguyên văn của SRS khi có |

## Scope

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| Icon tròn, ảnh minh hoạ, tiêu đề, mô tả, 1 nút | Nhiều nút, ảnh động |
| Variant lỗi, cỡ gọn | |

## Anatomy

| # | Phần | Class | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| 1 | Container | `.ds-empty-state` | Có | Căn giữa |
| 2 | Media | `.ds-empty-state__media` (SVG hoặc `img`) | Có | Icon 40 trong vòng 72, hoặc minh hoạ (SVG, `img`) lấp ô 160 × 120 |
| 3 | Tiêu đề | `.ds-empty-state__title` | Không | Một câu ngắn |
| 4 | Mô tả | `.ds-empty-state__text` | Có | Lý do trống |
| 5 | Action | `.ds-button.ds-empty-state__action` | Không | Thường `text` hoặc `tonal`; `filled` khi nút là lối ra duy nhất của màn |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `media` | `icon` · `illustration` | không class · `--illustration` | `icon` |
| `tone` | `neutral` · `error` | không class · `--error` | `neutral` |
| `density` | `default` · `compact` | không class · `--compact` | `default` |

Đánh dấu trên màn: `data-ds="empty-state"`.

## Variants

| Variant | Khác | Dùng ở |
|---|---|---|
| neutral | Media nền `surface-container-high` | Không có quán, không có kết quả, chưa có đơn |
| `--error` | Media nền `error-container` | Tải màn thất bại |
| `--compact` | Padding nhỏ | Trống trong một tab hoặc trong sheet |

## States

Empty state không có state tương tác; nút action theo state của [Button](../button/spec.md).

## Tokens

| Phần | Token |
|---|---|
| Container | `--ds-space-4xl`, `--ds-space-3xl`, `--ds-space-sm`, `--ds-color-on-surface-variant` |
| Container compact | `--ds-space-2xl`, `--ds-space-lg` |
| Media | `--ds-empty-state-media-size`, `--ds-empty-state-icon-size`, `--ds-radius-full`, `--ds-color-surface-container-high`; error: `--ds-color-error-container`, `--ds-color-on-error-container` |
| Media minh hoạ | `--ds-empty-state-illustration-width`, `--ds-empty-state-illustration-height`, `--ds-radius-none` |
| Tiêu đề | `--ds-type-title-medium`, `--ds-type-title-medium-tracking`, `--ds-color-on-surface` |
| Mô tả | `--ds-type-body-medium`, `--ds-type-body-medium-tracking`, `--ds-empty-state-text-max-width` |

## Size

| Thuộc tính | Giá trị | Token |
|---|---|---|
| Padding | 48 trên dưới, 32 trái phải (compact: 24 / 16) | `--ds-space-4xl`, `--ds-space-3xl` (`--ds-space-2xl`, `--ds-space-lg`) |
| Media icon | vòng 72, icon 40 | `--ds-empty-state-media-size` · `--ds-empty-state-icon-size` |
| Media minh hoạ | 160 × 120 | `--ds-empty-state-illustration-width` · `--ds-empty-state-illustration-height` |
| Khoảng cách giữa các phần | 8 | `--ds-space-sm` |
| Mô tả rộng tối đa | 280 | `--ds-empty-state-text-max-width` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Media trang trí mang `aria-hidden="true"`; ý nghĩa nằm trong chữ | Đọc mã màn |
| Empty state hiện sau khi tìm có `role="status"` để screen reader đọc | Tìm từ không có kết quả |
| Có ít nhất một lối ra (nút hoặc hướng dẫn) | Xem từng empty state |

## Do / Don't

| Do | Don't |
|---|---|
| Nói lý do trống và việc làm tiếp | Chỉ ghi "Không có dữ liệu" |
| Một nút hành động | Nhiều nút ngang hàng |
| Nút `filled` chỉ khi nó là lối ra duy nhất của màn | Nút `filled` khi màn còn hành động chính khác |

## Usage in Product

| Màn | Phần tử | Variant | Prototype hiện tại |
|---|---|---|---|
| `F001/SCR-01` | MSG-01, UC-01 E2 không có quán | neutral, có action | `.empty-state` (dự kiến) |
| `F001/SCR-02` | MSG-02 không có kết quả | neutral, có action xoá lọc | `.empty-state` (dự kiến) |
| `F001/SCR-10` | Chưa có đơn trong tab | `--compact` | `.empty-state` |

## Current Base

Custom, ghép từ icon + chữ theo typescale + [Button](../button/spec.md) (`text`, `tonal`, hoặc `filled` khi là lối ra duy nhất). Nền hiện tại (Material 3) không có empty state; chi tiết ở [base/material-3/README.md](../base/material-3/README.md).

## Open Questions

- Bộ minh hoạ của sản phẩm: `TBD`; hiện dùng icon trong vòng tròn.
