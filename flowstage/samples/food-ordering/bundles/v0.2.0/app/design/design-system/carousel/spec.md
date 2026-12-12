# Carousel: component spec

Dải item cuộn ngang để lướt nhanh một nhóm lựa chọn. Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [carousel.css](carousel.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| item | Một phần tử trong dải; chạm để mở. |
| card item | Item có ảnh trên, chữ dưới (ví dụ đơn để đặt lại). |
| category item | Item gồm icon trong ô bo và nhãn ngắn (danh mục món). |
| snap | Khi thả tay, dải dừng sao cho item thẳng mép trái. |

## Overview

Carousel cho phép xem nhiều lựa chọn mà không chiếm chiều dọc.

| Vai trò | Kiểu item | Ví dụ trong sản phẩm |
|---|---|---|
| Lối tắt theo danh mục | `category` | Lưới danh mục trang chủ |
| Gợi ý nội dung có ảnh | `card` | Thẻ Đặt lại |

- Không dùng khi: danh sách cần so sánh từng dòng → [List item](../list-item/spec.md); chọn bộ lọc → [Chip](../chip/spec.md).

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `items` | danh sách | `<ul class="ds-carousel">` > `<li>` > `.ds-carousel__item` (`<button>` hoặc `<a>`) | – |
| `itemType` | `card` · `category` | `.ds-carousel__item--card` · `--category` | – (bắt buộc chọn) |
| `media` | ảnh | `<img class="ds-carousel__media">` (card); chưa có ảnh thì phần tử rỗng cùng class giữ chỗ | – |
| `icon` | icon | `<span class="ds-carousel__icon"><svg>` (category) | – |
| `label` · `supporting` | chuỗi | `.ds-carousel__label` (card: 1 dòng; category: tối đa 2 dòng) · `.ds-carousel__supporting` | – |

Đánh dấu trên màn: `data-ds="carousel"`.

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Default | mặc định | – |
| Hover · Focus · Pressed (item) | `:hover` `:focus-visible` `:active` · `.is-*` | State layer theo `--ds-state-*-opacity`, nằm dưới nội dung: ảnh và ô icon che layer, layer chỉ thấy ở vùng chữ (chủ ý, giống [Card](../card/spec.md)); focus ring |

## Tokens

| Phần | Token |
|---|---|
| Card item | `--ds-carousel-item-width-card`, `--ds-color-surface-container-low`, `--ds-elevation-1`, `--ds-carousel-item-radius`; ảnh chờ `--ds-color-surface-container-highest` |
| Category item | `--ds-carousel-item-width-category`, `--ds-radius-md` |
| Category icon | `--ds-carousel-category-icon-size`, `--ds-size-icon`, `--ds-color-secondary-container`, `--ds-color-on-secondary-container`, `--ds-radius-lg` |
| Chữ | `--ds-type-title-small`, `--ds-type-title-small-tracking` (card) · `--ds-type-label-medium`, `--ds-type-label-medium-tracking` (category) · `--ds-type-body-small`, `--ds-type-body-small-tracking` (supporting); `--ds-color-on-surface`, `--ds-color-on-surface-variant` |
| Khoảng cách | `--ds-carousel-gap`, `--ds-space-lg` (lề dải), `--ds-space-xs`, `--ds-space-sm`, `--ds-space-md` |
| State layer | `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity` |
| Focus ring | `--ds-focus-ring-width`, `--ds-focus-ring-color`, `--ds-focus-ring-offset` |
| Chuyển động | `--ds-motion-duration-short-2`, `--ds-motion-easing-standard` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Dải là danh sách (`<ul>`, có `aria-label`), mỗi item một nút hoặc link có tên | Đọc mã màn |
| Cuộn được bằng bàn phím (Tab qua item) và bằng vuốt | Thao tác |
| Item cuối thấy được một phần để báo còn nội dung | Xem trên khung 440 |

## Do / Don't

| Do | Don't |
|---|---|
| Nhãn danh mục 1–2 từ | Nhãn dài bị cắt |
| Các item cùng một kiểu trong một dải | Trộn card và category trong một dải |

## Usage in Product

| Màn | Phần tử | Kiểu item |
|---|---|---|
| `F001/SCR-01` | #3 Lưới danh mục | `category` |
| `F001/SCR-01` | #4 Thẻ Đặt lại | `card` |

## Current Base

Nền hiện tại là Material 3: component Carousel. Ánh xạ và số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: dự án dùng dải cuộn tự do có snap với item cố định rộng (card 160, category 72), không dùng bố cục multi-browse đổi kích thước item của M3. Category item là kiểu item riêng của dự án.

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Bo item 28, khoảng cách 8 lấy theo hiểu biết về M3.
- Rộng item card 160 (`--ds-carousel-item-width-card`), category 72 (`--ds-carousel-item-width-category`), ô icon 56 (`--ds-carousel-category-icon-size`): quyết định của dự án.
