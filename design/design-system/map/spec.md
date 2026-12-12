# Map: component spec

Khung bản đồ để chọn một vị trí (ghim giữa) hoặc theo dõi các điểm trên bản đồ (marker). Component custom: design system nền không có bản đồ; trong app thật bản đồ là SDK bên ngoài, prototype dùng ảnh tĩnh.

- Status: `beta` · Tầng: L2 Components · CSS: [map.css](map.css)
- Căn cứ: component list F001 hàng "Bản đồ + ghim" (chọn địa chỉ) và "Bản đồ theo dõi".

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| map | Khung chứa bản đồ; trong prototype là ảnh tĩnh. |
| pin | Ghim cố định giữa khung; người dùng kéo bản đồ để đặt ghim vào vị trí. |
| marker | Điểm trên bản đồ; có 3 kiểu: điểm đầu (`origin`), điểm đang di chuyển (`moving`), điểm đích (`destination`). |
| caption | Địa chỉ của vị trí ghim, hiện dưới bản đồ. |

## Overview

Map chỉ là khung hiển thị; dữ liệu vị trí và hành vi kéo thuộc về màn.

| Mục | Nội dung |
|---|---|
| Dùng khi | Chọn chính xác một vị trí; xem một điểm đang di chuyển tới đâu |
| Không dùng khi | Chỉ cần hiện địa chỉ dạng chữ → [List item](../list-item/spec.md) |
| Trong prototype | Ảnh tĩnh lưu trong thư mục prototype; kéo ảnh bằng script của màn |

## Scope

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| Khung, ghim, 3 loại marker, caption | Zoom, nút định vị, đường đi vẽ theo dữ liệu |
| Cỡ thường 260 và `--compact` 200 | Bản đồ tương tác thật |

## Anatomy

| # | Phần | Class | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| 1 | Khung | `.ds-map` | Có | Cắt phần ảnh tràn |
| 2 | Ảnh bản đồ | `<img class="ds-map__image">` | Có | Mặc định phủ kín khung, nền giữ chỗ `surface-container-highest`; màn ghi đè vị trí, kích thước khi cho kéo |
| 3 | Ghim | `.ds-map__pin` > `<svg class="ds-map__pin-icon">` | Chọn vị trí | Giữa khung, màu error |
| 4 | Marker | `.ds-map__marker` (`--moving`, `--destination`) > `<svg class="ds-map__marker-icon">` | Theo dõi | Mặc định giữa khung; màn gán `--ds-map-marker-x`, `--ds-map-marker-y` trên từng marker |
| 5 | Caption | `.ds-map__caption` > `__street`, `__area` | Không | Dưới khung |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `size` | `default` · `compact` | không class · `--compact` | `default` |
| `draggable` | `true` · `false` | `--draggable` (con trỏ kéo) | `false` |
| `marker` | `origin` · `moving` · `destination` | `.ds-map__marker` · `--moving` · `--destination` | – |

Đánh dấu trên màn: `data-ds="map"`.

## Variants

| Variant | Gồm | Dùng ở |
|---|---|---|
| Chọn vị trí | Khung `--draggable` + ghim + caption | Chọn địa chỉ giao |
| Theo dõi | Khung + marker quán, tài xế, điểm giao | Theo dõi đơn |

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Đang kéo (`pressed`) | `:active` · `.is-pressed` khi `--draggable` | Con trỏ `grabbing` |
| Chưa có ảnh (`no-image`) | không có `__image` | Nền `surface-container-high` |

## Tokens

| Phần | Token |
|---|---|
| Khung | `--ds-color-surface-container-high` |
| Ảnh (nền giữ chỗ) | `--ds-color-surface-container-highest` |
| Ghim | `--ds-color-error` |
| Marker | `--ds-color-surface`, `--ds-color-primary`, `--ds-color-on-primary`, `--ds-color-error`, `--ds-color-on-error`, `--ds-radius-full`, `--ds-elevation-2`, `--ds-size-icon-sm` |
| Caption | `--ds-type-title-medium`, `--ds-type-title-medium-tracking`, `--ds-type-body-medium`, `--ds-type-body-medium-tracking`, `--ds-color-on-surface`, `--ds-color-on-surface-variant`, `--ds-space-md`, `--ds-space-lg`, `--ds-space-xs` |

Tham số runtime (không khai trong `tokens.css`; màn gán bằng `style` trên từng `.ds-map__marker`):

| Tham số | Nghĩa | Mặc định |
|---|---|---|
| `--ds-map-marker-x` | Vị trí ngang của tâm marker trong khung | `50%` |
| `--ds-map-marker-y` | Vị trí dọc của tâm marker trong khung | `50%` |

## Size

| Thuộc tính | Giá trị | Token |
|---|---|---|
| Chiều cao khung | 260 (compact 200) | 260px · 200px |
| Ghim | 44 × 44 | 44px |
| Marker | 36 × 36, icon 18 | 36px · `--ds-size-icon-sm` |
| Caption padding | 12 trên, 16 trái phải, 4 dưới | `--ds-space-md`, `--ds-space-lg`, `--ds-space-xs` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Khung có `role="img"` và `aria-label` mô tả ("Bản đồ, ghim tại 12 Lê Lợi") | Screen reader |
| Chọn vị trí phải làm được không cần kéo: có ô tìm địa chỉ hoặc danh sách địa chỉ | Đi flow chọn địa chỉ chỉ bằng bàn phím |
| Caption cập nhật khi ghim đổi (`aria-live="polite"`) | Kéo bản đồ, nghe screen reader |

## Do / Don't

| Do | Don't |
|---|---|
| Ghim đứng yên, bản đồ chạy | Bắt người dùng kéo ghim nhỏ |
| Hiện địa chỉ chữ ngay dưới bản đồ | Chỉ có bản đồ, không có chữ |

## Usage in Product

| Màn | Phần tử | Variant | Prototype hiện tại |
|---|---|---|---|
| `F001/SCR-06` | #3 Bản đồ + ghim | Chọn vị trí | `.map`, `.map-caption`, `data-m3="Map (custom)"` |
| `F001/SCR-07` | #4 Bản đồ theo dõi | Theo dõi | ảnh `assets/map.svg` + 3 marker CSS |

## Current Base

Custom, không ghép từ component nào của nền; chỉ dùng token màu, bóng, bo góc. Nền hiện tại (Material 3) không có bản đồ; chi tiết ở [base/material-3/README.md](../base/material-3/README.md).

## Open Questions

- SDK bản đồ của app thật (Google Maps, Apple Maps hay khác): `TBD`; spec chỉ ràng buộc khung, ghim, marker.
- Kích thước 260, 44, 36 là giá trị dự án đang dùng, chưa đối chiếu với SDK.
