# Skeleton: component spec

Khối xám giữ chỗ cho nội dung đang tải, có hiệu ứng ánh sáng chạy ngang. Component custom: design system nền hiện tại chỉ có progress indicator, không có skeleton.

- Status: `beta` · Tầng: L2 Components · CSS: [skeleton.css](skeleton.css)
- Căn cứ: component list F001 hàng "Skeleton khi kiểm tra giỏ" (giỏ hàng) và skeleton trang chủ, trang quán.

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| skeleton | Hình giữ chỗ có dáng gần giống nội dung sắp hiện. |
| shimmer | Dải sáng chạy ngang báo đang tải. |
| reduced motion | Cài đặt của máy yêu cầu bớt chuyển động; skeleton tắt shimmer. |

## Overview

Skeleton giữ bố cục ổn định trong lúc tải, để nội dung hiện ra không làm màn nhảy.

| Mục | Nội dung |
|---|---|
| Dùng khi | Biết trước dáng nội dung: dòng chữ, thẻ quán, dòng món, tổng tiền đang tính |
| Không dùng khi | Không biết thời gian và dáng → [Progress indicator](../progress-indicator/spec.md); thao tác của một nút → state loading của [Button](../button/spec.md) |
| Thời gian | Thay bằng nội dung thật ngay khi có dữ liệu; tải lỗi thì thay bằng thông báo lỗi, không để skeleton chạy mãi |

## Scope

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| Dòng chữ (3 độ dài), khối, tròn, ảnh vuông | Skeleton dựng sẵn cho từng màn (màn tự ghép) |
| Tắt shimmer khi reduced motion | |

## Anatomy

| # | Phần | Class | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| 1 | Khối giữ chỗ | `.ds-skeleton` + variant | Có | Một phần tử, không có con |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `shape` | `default` · `line` · `block` · `circle` · `image` | không class · `--line` · `--block` · `--circle` · `--image` | `default` |
| `width`, `height` (shape `default`) | độ dài CSS | tham số runtime `--ds-skeleton-width`, `--ds-skeleton-height`, đặt bằng `style` trên chính phần tử skeleton | rộng hết vùng chứa · cao 14 (`--ds-type-body-medium-size`) |
| `length` (line) | `full` · `medium` · `short` | không class · `--line-medium` · `--line-short` | `full` |

Đánh dấu trên màn: `data-ds="skeleton"`.

## Variants

| Variant | Kích thước | Thay cho |
|---|---|---|
| default | theo `--ds-skeleton-width` × `--ds-skeleton-height`, bo xs | Hình không khớp shape có sẵn (ảnh bìa, ảnh món 88) |
| `--line` | cao bằng cỡ chữ body-medium, rộng 100% / 70% / 40% | Dòng chữ, giá tiền |
| `--block` | 100% × 72, bo md | Thẻ, khối thông tin |
| `--circle` | 40 × 40 | Avatar |
| `--image` | 56 × 56, bo sm | Ảnh món, ảnh quán trong dòng |

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Đang tải | mặc định | Shimmer chạy 1,2 giây một vòng |
| Reduced motion | `prefers-reduced-motion: reduce` · `.is-reduced-motion` | Không shimmer, nền phẳng |

## Tokens

| Phần | Token |
|---|---|
| Nền, dải sáng | `--ds-color-surface-container-high`, `--ds-color-surface-container-highest` |
| Bo góc | `--ds-radius-xs` (line), `--ds-radius-md` (block), `--ds-radius-full` (circle), `--ds-radius-sm` (image) |
| Kích thước | `--ds-type-body-medium-size`, `--ds-space-xs`, `--ds-skeleton-block-height`, `--ds-list-item-avatar-size`, `--ds-list-item-image-size` |
| Tham số runtime | `--ds-skeleton-width`, `--ds-skeleton-height` (không khai trong tokens, màn đặt trên phần tử) |
| Chuyển động | `--ds-skeleton-shimmer-duration`, `--ds-motion-easing-linear` |

## Size

| Thuộc tính | Giá trị | Token |
|---|---|---|
| Line cao | 14 | `--ds-type-body-medium-size` |
| Line khoảng cách trên dưới | 4 | `--ds-space-xs` |
| Block cao | 72 | `--ds-skeleton-block-height` |
| Circle | 40 | `--ds-list-item-avatar-size` |
| Image | 56 | `--ds-list-item-image-size` |
| Một vòng shimmer | 1200ms | `--ds-skeleton-shimmer-duration` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Vùng đang tải có `aria-busy="true"`; skeleton mang `aria-hidden="true"` | Đọc mã màn |
| Có một nhãn đọc được cho screen reader ("Đang tải") | Screen reader |
| Tắt shimmer khi máy bật reduced motion | Bật cài đặt, xem màn |

## Do / Don't

| Do | Don't |
|---|---|
| Ghép skeleton đúng dáng nội dung thật | Một khối xám lớn cho cả màn |
| Thay skeleton bằng lỗi khi tải hỏng | Để skeleton chạy mãi |

## Usage in Product

| Màn | Phần tử | Variant | Prototype hiện tại |
|---|---|---|---|
| `F001/SCR-05` | Kiểm tra giỏ (`DANG_KIEM_TRA`), tổng tiền đang tính | `--line` | `.skeleton.sk-line` |
| `F001/SCR-01`, `F001/SCR-03` | Thẻ quán, dòng món khi tải | `--block`, `--image`, `--line` | `.skeleton` |

## Current Base

Custom, dùng token màu surface container của nền. Nền hiện tại (Material 3) không có skeleton, gần nhất là Linear progress indicator; chi tiết ở [base/material-3/README.md](../base/material-3/README.md).

## Open Questions

- Thời lượng shimmer 1200ms (`--ds-skeleton-shimmer-duration`) là giá trị dự án đang dùng, nằm ngoài thang `--ds-motion-duration-*` của nền.
