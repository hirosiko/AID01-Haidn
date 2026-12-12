# Progress indicator: component spec

Báo hệ thống đang xử lý, có hoặc không biết tiến độ. Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [progress-indicator.css](progress-indicator.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| linear | Thanh ngang. |
| circular | Vòng tròn. |
| determinate | Biết tiến độ: phần tô đầy theo giá trị 0–1. |
| indeterminate | Không biết tiến độ: chạy lặp. |

## Overview

Dùng khi chờ dưới vài giây và chưa có nội dung để vẽ khung.

| Vai trò | Variant | Ví dụ trong sản phẩm |
|---|---|---|
| Đang tải lại một vùng, kèm khung chờ | `linear` indeterminate | Kiểm tra giỏ, tính lại phí |
| Đang xử lý một thao tác tại chỗ | `circular` indeterminate (`--small` cỡ icon) | Tải ảnh lên |
| Tiến độ đo được | `linear` determinate | Tiến trình đơn (bên trong [Progress stepper](../progress-stepper/spec.md)) |

- Không dùng khi: nội dung sắp hiện có hình dạng biết trước → [Skeleton](../skeleton/spec.md); nút đang gửi → state Loading của [Button](../button/spec.md).

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `linear` · `circular` | `.ds-progress-indicator.ds-progress-indicator--linear` · `--circular` | – (bắt buộc chọn) |
| `indeterminate` | `true` · `false` | `.is-indeterminate` | `false` |
| `value` | 0–1 | biến `--ds-progress-value` trên phần tử (`style="--ds-progress-value: .6"`) | 0 |
| `size` | `default` · `small` | không class · `.ds-progress-indicator--small` (circular cỡ `--ds-size-icon`, nét `--ds-progress-circular-stroke-small`) | `default` |

Linear cần phần con `<span class="ds-progress-indicator__indicator">`. Đánh dấu trên màn: `data-ds="progress-indicator"`.

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Determinate | đặt `--ds-progress-value` | Phần tô = giá trị |
| Indeterminate | `.is-indeterminate` | Chạy lặp trên track (linear: đoạn 40% chạy hết thanh; circular: cung 1/4 vòng quay); giảm tốc khi người dùng bật giảm chuyển động |

## Tokens

| Phần | Token |
|---|---|
| Indicator | `--ds-color-primary` |
| Track | `--ds-color-surface-container-highest` |
| Kích thước | `--ds-progress-linear-height`, `--ds-progress-circular-size`, `--ds-progress-circular-stroke`, `--ds-progress-circular-stroke-small`, `--ds-size-icon`, `--ds-radius-full` |
| Chuyển động | `--ds-motion-duration-medium-2`, `--ds-motion-easing-standard` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| `role="progressbar"`; determinate có `aria-valuenow`, `aria-valuemin`, `aria-valuemax` | Đọc mã màn |
| Có `aria-label` nói việc đang chờ ("Đang kiểm tra giỏ") | Đọc mã màn |
| Tôn trọng `prefers-reduced-motion` | Bật giảm chuyển động trong máy |

## Do / Don't

| Do | Don't |
|---|---|
| Đặt sát vùng đang tải | Đặt giữa màn khi chỉ một vùng tải |
| Một indicator mỗi vùng | Vừa skeleton vừa spinner cùng chỗ |

## Usage in Product

| Màn | Phần tử | Variant |
|---|---|---|
| `F001/SCR-05` | Kiểm tra giỏ, tính lại phí (`S4.2:DANG_KIEM_TRA`), đi kèm Skeleton | `linear` indeterminate |
| `F001/SCR-08`, `F001/SCR-09` | Ô ảnh đang tải lên | `circular` `--small` indeterminate |
| `F001/SCR-07` | #2 Tiến trình đơn, bên trong Progress stepper | `linear` determinate |

## Current Base

Nền hiện tại là Material 3: component Progress indicators. Ánh xạ và số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: indeterminate dùng chuyển động đơn giản (một đoạn chạy ngang, một cung quay), không theo đúng đường cong chuyển động của M3.

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Linear cao 4, circular 48 nét 4, track `surface-container-highest` lấy theo hiểu biết về M3 (bản M3 mới có thể đổi track sang `secondary-container` và thêm khoảng hở).
- Dùng progress indicator ở `F001/SCR-08`, `F001/SCR-09` khi tải ảnh: giả định, spec prototype của bước chưa ghi.
