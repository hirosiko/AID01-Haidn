# Badge: component spec

Dấu nhỏ gắn lên icon để báo có thông tin mới hoặc số lượng (tin nhắn mới, số món). Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng.

- Status: `beta` · Tầng: L2 Components · CSS: [badge.css](badge.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| small badge | Chấm tròn, không chữ: chỉ báo "có mới". |
| large badge | Viên có số: báo số lượng. |
| anchor | Phần tử mà badge gắn vào (thường là icon button). |

## Overview

Badge chỉ báo, không bấm được; hành động nằm ở phần tử được gắn.

| Vai trò | Variant | Ví dụ |
|---|---|---|
| Có tin mới, chưa cần số | small (mặc định) | Chấm trên nút Nhắn tin |
| Số lượng cần biết | `large` | Số tin chưa đọc |

- Không dùng khi: nhãn trạng thái bằng chữ ("Hết món", "Đang giao") → [Tag](../tag/spec.md).

## Properties

Đánh dấu trên màn: `data-ds="badge"`.

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `size` | `small` · `large` | không class · `.ds-badge--large` | `small` |
| `content` | `empty` (small) · số 1–999 · `999+` (large) | chữ trong `.ds-badge` | `empty` |
| `anchor` | `none` · `icon-button` | đứng riêng · `.ds-icon-button.ds-badge-anchor` bọc badge, badge nằm góc trên phải | `none` |

- Anchor chỉ hỗ trợ [Icon button](../icon-button/spec.md): `.ds-badge-anchor` luôn đi cùng `.ds-icon-button`; không gắn badge lên icon trần hay phần tử khác.

## States

Không có state tương tác; chỉ hiện hoặc ẩn.

## Tokens

| Phần | Token |
|---|---|
| Nền, chữ | `--ds-color-error`, `--ds-color-on-error` |
| Kích thước | `--ds-badge-size-small`, `--ds-badge-size-large`; padding ngang large `--ds-space-xs` |
| Vị trí trên anchor | `--ds-space-2xs`, `--ds-space-xs`, `--ds-space-sm`, `--ds-space-md` |
| Hình | `--ds-radius-full` |
| Chữ | `--ds-type-label-small`, `--ds-type-label-small-tracking` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Thông tin của badge có trong `aria-label` của anchor ("Nhắn tin, có tin mới") | Đọc mã màn |
| Badge đặt `aria-hidden="true"` để không đọc hai lần | Đọc mã màn |

## Do / Don't

| Do | Don't |
|---|---|
| Ẩn badge khi đã xem | Giữ chấm mãi sau khi người dùng đã mở |
| Số lớn hơn 999 viết "999+" | Kéo dài badge theo số |

## Usage in Product

| Màn | Phần tử | Variant |
|---|---|---|
| `F001/SCR-07` | Chấm báo tin mới trên nút Nhắn tin (#5) | small |

## Current Base

Nền hiện tại là Material 3: component Badges. Ánh xạ: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: không.

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Kích thước 6 và 16, vị trí so với icon 24.
