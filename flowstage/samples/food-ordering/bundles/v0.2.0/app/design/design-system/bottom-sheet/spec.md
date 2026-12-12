# Bottom sheet: component spec

Tấm trượt lên từ đáy chứa nội dung phụ của màn: lựa chọn, form ngắn, giải thích. Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [bottom-sheet.css](bottom-sheet.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| modal | Sheet có scrim, chặn màn bên dưới đến khi đóng. |
| full-height | Sheet cao gần hết vùng chứa (chừa safe area trên), cho nội dung dài như chọn tuỳ chọn món. |
| drag handle | Vạch ngang ở đỉnh sheet; kéo hoặc chạm để đóng. |
| safe area | Phần đáy, đỉnh khung máy bị hệ điều hành chiếm; sheet cộng thêm padding bằng `--ds-size-safe-area-bottom`. |

## Overview

Sheet giữ người dùng trong ngữ cảnh màn hiện tại, đóng xong quay lại đúng chỗ.

| Vai trò | Variant | Ví dụ trong sản phẩm |
|---|---|---|
| Chọn một trong danh sách, form ngắn, giải thích | `modal` | Chọn thanh toán, sửa người nhận, giải thích phí, lý do huỷ, nhắn tài xế, tip |
| Nội dung dài, nhiều nhóm chọn | `full-height` | Chọn tuỳ chọn món |

- Không dùng khi: cần quyết định chặn → [Dialog](../dialog/spec.md); vài hành động ngắn gắn với một dòng → [Menu](../menu/spec.md).
- Ô nhập trong sheet dùng Text field.

## Anatomy

| # | Phần | Class | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| 1 | Scrim | `.ds-bottom-sheet__scrim` | Có | Phần tử riêng, ngay trước sheet |
| 2 | Container | `.ds-bottom-sheet` (`--full-height`) | Có | Gán `--ds-text-field-container-color` theo nền sheet |
| 3 | Handle | `<button class="ds-bottom-sheet__handle">` | Không | Không có handle thì headline tự chừa khoảng trên |
| 4 | Headline | `.ds-bottom-sheet__headline` | Không | – |
| 5 | Content | `.ds-bottom-sheet__content` | Không | Chữ, Text field (các field liền nhau tự cách nhau); List item đặt trực tiếp trong sheet, không bọc |
| 6 | Actions | `.ds-bottom-sheet__actions` | Không | Cột nút, nút chính `.ds-button--filled.ds-button--block` |

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `modal` · `full-height` | `.ds-bottom-sheet` · `+ .ds-bottom-sheet--full-height` | `modal` |
| `scrim` | `true` | `<div class="ds-bottom-sheet__scrim">` ngay trước sheet | `true` |
| `handle` | `true` · `false` | `<button class="ds-bottom-sheet__handle" aria-label="Đóng">` | `true` |
| `headline` | chuỗi | `.ds-bottom-sheet__headline` | – |
| `content` | nội dung | `.ds-bottom-sheet__content`, hoặc List item trực tiếp | – |
| `actions` | `true` · `false` | `.ds-bottom-sheet__actions` (nút chính `.ds-button--filled.ds-button--block`) | `false` |

Sheet nằm absolute trong vùng chứa có `position: relative`; padding đáy = `--ds-space-lg` + `--ds-size-safe-area-bottom`. Đánh dấu trên màn: `data-ds="bottom-sheet"`.

## States

| State | Cách bật | Thay đổi |
|---|---|---|
| Mở (`open`) | màn chèn scrim + sheet | Trượt lên với `--ds-motion-duration-medium-2`, `--ds-motion-easing-emphasized-decelerate` |
| Handle hover · focus | `:hover` `:focus-visible` · `.is-hover` `.is-focus` | Vạch đậm lên; focus ring |
| Handle disabled | `disabled` · `.is-disabled` | Vạch mờ theo `--ds-state-disabled-container-opacity`; dùng khi sheet đang gửi, chưa đóng được |
| Đóng | chạm scrim, chạm handle, nút đóng | Màn gỡ phần tử |

## Tokens

| Phần | Token |
|---|---|
| Container | `--ds-color-surface-container-low`, `--ds-color-on-surface`, `--ds-elevation-1`, `--ds-bottom-sheet-radius` (2 góc trên), `--ds-radius-none` |
| Handle | `--ds-color-on-surface-variant`, `--ds-bottom-sheet-handle-width`, `--ds-bottom-sheet-handle-height`, `--ds-radius-full`, `--ds-radius-sm`, `--ds-focus-ring-width`, `--ds-focus-ring-color`; disabled: `--ds-color-on-surface` × `--ds-state-disabled-container-opacity` |
| Headline · content | `--ds-type-title-large`, `--ds-type-title-large-tracking` · `--ds-type-body-large`, `--ds-type-body-large-tracking`, `--ds-color-on-surface-variant` |
| Text field trong sheet | gán `--ds-text-field-container-color` = `--ds-color-surface-container-low` |
| Scrim | `--ds-color-scrim` × `--ds-scrim-opacity` |
| Kích thước | `--ds-bottom-sheet-max-width`, `--ds-space-2xl` (lề ngang), `--ds-size-safe-area-bottom`, `--ds-size-safe-area-top` |
| Khoảng cách | `--ds-space-xs`, `--ds-space-sm`, `--ds-space-lg`, `--ds-space-xl` |
| Chuyển động | `--ds-motion-duration-short-4`, `--ds-motion-duration-medium-2`, `--ds-motion-easing-standard`, `--ds-motion-easing-emphasized-decelerate` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| `role="dialog"`, `aria-modal="true"`, `aria-labelledby` trỏ headline | Đọc mã màn |
| Handle là `<button>` có `aria-label="Đóng"` (không chỉ dựa vào cử chỉ kéo) | Đọc mã màn |
| Mở thì focus vào sheet; đóng thì focus về phần tử mở nó | Thao tác bằng bàn phím |
| Nội dung cuối không bị safe area che | Xem trong khung điện thoại |

## Do / Don't

| Do | Don't |
|---|---|
| Một mục đích mỗi sheet | Mở sheet chồng sheet |
| Nút chính full-width ở cuối sheet | Đặt nút chính ở đầu sheet |
| Text field trong sheet đổi nền label theo nền sheet | Để label của field outlined lộ nền màn |

## Usage in Product

| Màn | Phần tử | Variant |
|---|---|---|
| `F001/SCR-04` | Option sheet chọn tuỳ chọn món | `full-height` |
| `F001/SCR-05` | #9 Giải thích phí; #2 Form người nhận; #11 Chọn thanh toán | `modal` |
| `F001/SCR-07` | #6 Nhắn tin tài xế; lý do huỷ (UC-07) | `modal` |
| `F001/SCR-08` | #8 Tip; #5 chọn nguồn ảnh (Camera / Thư viện) | `modal` |
| `F001/SCR-09` | #3 chọn nguồn ảnh | `modal` |

## Current Base

Nền hiện tại là Material 3: component Bottom sheets (modal). Ánh xạ và số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: `full-height` là cách dự án dùng sheet modal cho nội dung dài (M3 gọi chung là modal bottom sheet, mở rộng tới gần hết màn).

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Bo 28, handle 32 × 4 cách đỉnh 22, độ mờ handle 0.4, max-width 640, nền `surface-container-low` lấy theo hiểu biết về M3.
- Chiều cao tối đa của sheet `modal` là 85% vùng chứa: quyết định của dự án.
