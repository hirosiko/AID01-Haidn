# Progress stepper: component spec

Thanh tiến trình theo mốc của một quy trình nhiều giai đoạn (đơn hàng: quán nhận → đang chuẩn bị → đang giao → đã giao). Component custom: design system nền không có stepper tiến trình.

- Status: `beta` · Tầng: Snowflake (component nghiệp vụ) · CSS: [progress-stepper.css](progress-stepper.css)
- Căn cứ: component list F001 hàng "Stepper tiến trình" (theo dõi đơn, 4 mốc có nhãn chữ).

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| progress stepper | Dãy mốc nối nhau cho biết quy trình đang ở giai đoạn nào. |
| step | Một mốc: icon tròn + nhãn chữ. |
| complete | Mốc đã qua, tô màu chính. |
| current | Mốc đang diễn ra, có quầng sáng và nhãn đậm. |
| connector | Đường nối giữa hai mốc, tô màu khi mốc trước đã qua. |

## Overview

Người dùng nhìn một lần biết đơn đang ở đâu; chi tiết thời gian nằm ở tiêu đề màn.

| Mục | Nội dung |
|---|---|
| Dùng khi | Quy trình có 3–5 giai đoạn cố định, đi một chiều |
| Không dùng khi | Tiến độ theo phần trăm, không có mốc → [Progress indicator](../../design-system/progress-indicator/spec.md); các bước của một form người dùng tự đi → `TBD` |
| Nhãn | Nhãn mốc lấy nguyên văn từ SRS của tính năng |

## Scope

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| Ngang, 3–5 mốc, state chưa tới / đã qua / hiện tại / lỗi | Bố cục dọc, thời gian dưới từng mốc |

## Anatomy

| # | Phần | Class | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| 1 | Container | `ol.ds-progress-stepper` | Có | Danh sách có thứ tự |
| 2 | Mốc | `li.ds-progress-stepper__step` | Có | State bằng `.is-complete`, `.is-current`, `.is-error` |
| 3 | Đường nối | `::before` của mốc thứ 2 trở đi | Có | Tự vẽ |
| 4 | Marker | `.ds-progress-stepper__marker` > `<svg>` | Có | Tròn 32, icon 18. Icon do markup đặt: mốc chưa tới và hiện tại dùng icon của mốc; mốc `.is-complete` dùng icon check; mốc `.is-error` dùng icon close |
| 5 | Nhãn | `.ds-progress-stepper__label` | Có | label-medium; mốc hiện tại label-large |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `steps` | 3–5 mốc | số `li` | – |
| `current` | chỉ số mốc · `done` | `.is-current` trên mốc đó, `.is-complete` trên các mốc trước; `done`: mọi mốc `.is-complete`, không có `.is-current` | mốc đầu |
| `error` | chỉ số mốc bị dừng | `.is-error` thay `.is-current` | không có |

Đánh dấu trên màn: `data-ds="progress-stepper"`.

## Variants

Một variant (ngang). Số mốc do màn quyết định.

## States

| State của mốc | Cách bật | Thay đổi |
|---|---|---|
| Chưa tới | mặc định | Marker `surface-container-highest`, nhãn `on-surface-variant` |
| Đã qua | `.is-complete` | Marker `primary`, đường nối sau nó `primary`; icon check |
| Hiện tại | `.is-current` | Marker `primary-container` + quầng 4; nhãn `primary`, label-large |
| Lỗi / huỷ | `.is-error` | Marker `error-container`, nhãn `error`; icon close |
| Hoàn tất (`current=done`) | mọi mốc `.is-complete` | Cả dãy `primary`, mọi marker icon check |

## Tokens

| Phần | Token |
|---|---|
| Marker | `--ds-radius-full`, `--ds-color-surface-container-highest`, `--ds-color-primary`, `--ds-color-on-primary`, `--ds-color-primary-container`, `--ds-color-on-primary-container`, `--ds-size-icon-sm` |
| Quầng mốc hiện tại | `--ds-color-primary` × `--ds-state-focus-opacity`, `--ds-space-xs` |
| Đường nối | `--ds-progress-linear-height`, `--ds-radius-full`, `--ds-color-surface-container-highest` / `--ds-color-primary` |
| Nhãn | `--ds-type-label-medium`, `--ds-type-label-large`, `--ds-color-on-surface-variant`, `--ds-color-on-surface`, `--ds-color-primary` |
| Lỗi | `--ds-color-error-container`, `--ds-color-on-error-container`, `--ds-color-error` |

## Size

| Thuộc tính | Giá trị | Token |
|---|---|---|
| Marker | 32, icon 18 | 32px · `--ds-size-icon-sm` |
| Đường nối dày | 4 | `--ds-progress-linear-height` |
| Khoảng hở đường nối ↔ marker | 4 | `--ds-space-xs` |
| Marker ↔ nhãn | 4 | `--ds-space-xs` |
| Padding container | 8 trên dưới, 16 trái phải | `--ds-space-sm`, `--ds-space-lg` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Dùng `ol`; mốc hiện tại có `aria-current="step"` | Đọc mã màn |
| Mốc đã qua, lỗi có chữ ẩn cho screen reader ("đã xong", "đã huỷ") | Screen reader |
| Đổi mốc khi đang xem được thông báo (`aria-live="polite"` ở tiêu đề màn) | Giả lập đổi trạng thái đơn |
| Không chỉ dựa vào màu: mốc hiện tại có quầng và chữ đậm hơn | Xem bản đen trắng |

## Do / Don't

| Do | Don't |
|---|---|
| Nhãn ngắn, 1–2 từ | Nhãn dài xuống nhiều dòng |
| Giữ đủ mọi mốc kể cả mốc chưa tới | Chỉ hiện mốc hiện tại |

## Usage in Product

| Màn | Phần tử | State | Prototype hiện tại |
|---|---|---|---|
| `F001/SCR-07` | #2 Stepper 4 mốc | theo giai đoạn ở SRS mục 4.3 | 4 icon + nhãn, đường nối tô màu (order-tracking.css) |

## Current Base

Custom, ghép từ icon + nhãn theo typescale và đường của [Progress indicator](../../design-system/progress-indicator/spec.md) linear. Nền hiện tại (Material 3) không có stepper; chi tiết ở [base/material-3/README.md](../../design-system/base/material-3/README.md).

## Open Questions

- Marker 32 là giá trị dự án đặt, chưa có nguồn nền.
