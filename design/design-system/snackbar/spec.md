# Snackbar: component spec

Thông báo ngắn ở đáy màn, tự ẩn, không chặn thao tác. Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [snackbar.css](snackbar.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| toast | Tên gọi trong SRS cho thông báo ngắn tự ẩn; trong design system là snackbar. |
| action | Một nút chữ trong snackbar ("Hoàn tác", "Xem giỏ"). |
| offset | Khoảng cách từ đáy vùng chứa; nâng lên khi màn có thanh đáy để không che nút. |

## Overview

Snackbar báo kết quả một thao tác vừa làm; người dùng không phải phản hồi.

| Vai trò | Variant | Ví dụ trong sản phẩm |
|---|---|---|
| Kết quả ngắn, một dòng | `single-line` (mặc định) | Đã thêm vào giỏ, đã gửi đánh giá |
| Câu dài hai dòng, kèm action | `two-line` | Thông báo có câu MSG dài |

- Không dùng khi: lỗi cần quyết định → [Dialog](../dialog/spec.md); cảnh báo phải thấy liên tục → [Banner](../banner/spec.md).

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `single-line` · `two-line` | `.ds-snackbar` · `+ .ds-snackbar--two-line` | `single-line` |
| `text` | chuỗi | `.ds-snackbar__text` | – |
| `action` | `none` · `one` | không có · `<button class="ds-button ds-button--text ds-snackbar__action">` | `none` |
| `close` | `true` · `false` | `<button class="ds-snackbar__close" aria-label="Đóng">` sau text và action; `two-line`: cùng hàng action, không có action thì cạnh chữ | `false` |
| `offset` | độ dài | biến `--ds-snackbar-offset-bottom` trên snackbar (màn đặt bằng chiều cao thanh đáy) | `--ds-space-lg` |
| `static` | `true` · `false` | `.ds-snackbar--static` (trong luồng, cho trang xem thử) | `false` |

Đánh dấu trên màn: `data-ds="snackbar"`.

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Hiện | màn chèn phần tử | Trượt lên với `--ds-motion-duration-short-4` |
| Ẩn | màn gỡ sau 4–10 giây hoặc khi bấm action, close | – |
| Action, close: hover · focus · pressed | theo [Button](../button/spec.md); close dùng `.is-hover` `.is-focus` `.is-pressed` | State layer; focus ring vẽ bên trong, màu `--ds-color-inverse-primary` |

## Tokens

| Phần | Token |
|---|---|
| Container | `--ds-color-inverse-surface`, `--ds-elevation-3`, `--ds-snackbar-radius`, `--ds-snackbar-min-height` |
| Chữ | `--ds-color-inverse-on-surface`, `--ds-type-body-medium`, `--ds-type-body-medium-tracking` |
| Action | `--ds-color-inverse-primary` |
| Close | `--ds-icon-button-size`, `--ds-icon-button-radius`, `--ds-size-icon` |
| State layer, focus ring (action, close) | `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity`, `--ds-focus-ring-width`, `--ds-color-inverse-primary` |
| Vị trí, khoảng cách | `--ds-space-lg` (lề), `--ds-space-sm`, `--ds-space-xs`, `--ds-size-safe-area-bottom` |
| Chuyển động | `--ds-motion-duration-short-4`, `--ds-motion-easing-emphasized-decelerate` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Vùng chứa có `role="status"` (`aria-live="polite"`) để screen reader đọc | Đọc mã màn |
| Snackbar có action thì không tự ẩn dưới 10 giây | Đo thời gian |
| Không che nút chính của thanh đáy | Xem trên màn có thanh đáy |

## Do / Don't

| Do | Don't |
|---|---|
| Một snackbar một lúc; cái mới thay cái cũ | Xếp chồng nhiều snackbar |
| Tối đa một action | Hai action trong một snackbar |
| Câu MSG lấy nguyên văn SRS mục 9 | Viết lại câu |

## Usage in Product

| Màn | Phần tử | Ghi chú |
|---|---|---|
| `F001/SCR-03`, `F001/SCR-04` | MSG-05, MSG-06 | Nằm trên thanh giỏ (đặt `offset`) |
| `F001/SCR-05` | MSG-16 | Nằm trên Bottom action bar |
| `F001/SCR-07` | MSG-14, MSG-27, MSG-36; đổi tài xế, gọi lỗi | – |
| `F001/SCR-08` | MSG-30, MSG-31 | – |

## Current Base

Nền hiện tại là Material 3: component Snackbar. Ánh xạ và số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: không.

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Cao 48 (một dòng), 68 (hai dòng), bo 4, padding 16/8, thời gian hiện 4–10 giây lấy theo hiểu biết về M3.
- Thời gian tự ẩn chính xác của từng MSG: SRS chưa ghi, màn dùng 4 giây.
