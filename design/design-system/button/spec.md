# Button: component spec

Nút bấm để thực hiện một hành động (đặt đơn, gửi, xác nhận, huỷ). Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo và anatomy theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [button.css](button.css)
- Căn cứ: research [primary-action](research/primary-action/README.md) (nút chính dính đáy).

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| variant | Mức nhấn mạnh của nút: filled, tonal, elevated, outlined, text. |
| state | Trạng thái tương tác: default, hover, focus, pressed, disabled, loading. |
| state layer | Lớp phủ màu nội dung, độ mờ đổi theo state. |
| loading | Đang xử lý sau khi bấm: spinner thay nhãn, nút giữ nguyên kích thước. |
| block | Nút chiếm hết chiều ngang vùng chứa. |
| touch target | Vùng chạm tối thiểu, không nhỏ hơn `--ds-size-touch-target`. |

## Overview

Mỗi vùng màn hình có tối đa một nút filled cho hành động chính; hành động phụ dùng variant nhẹ hơn.

| Vai trò | Variant | Ví dụ trong sản phẩm |
|---|---|---|
| Hành động chính, kết thúc một flow | `filled` | Đặt đơn, Xác nhận địa chỉ, Gửi đánh giá |
| Hành động phụ cần nổi | `tonal` | Thử lại khi tải lỗi |
| Hành động phụ ngang hàng hành động chính | `outlined` | Đặt lại, Báo sự cố |
| Hành động nhẹ, link trong nội dung, nút của dialog, snackbar | `text` | Thêm món, Huỷ đơn, Cần hỗ trợ |
| Cần tách khỏi nền có hoạ tiết | `elevated` | Chưa dùng |

- Không dùng khi: chỉ có icon → [Icon button](../icon-button/spec.md); đi tới trang khác trong văn bản → link; hành động chính kèm tổng tiền dính đáy → đặt nút trong [Bottom action bar](../bottom-action-bar/spec.md).

## Properties

API của component trong CSS. Thêm `--block` cho nút full-width.

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `filled` · `tonal` · `elevated` · `outlined` · `text` | `.ds-button--<variant>` | không có class: giống `text` nhưng padding 24 |
| `block` | `true` · `false` | `.ds-button--block` | `false` |
| `icon` | có · không | `<svg class="ds-button__icon">` đầu hoặc cuối nhãn | không |
| `disabled` | `true` · `false` | `disabled` hoặc `aria-disabled="true"` | `false` |
| `loading` | `true` · `false` | `.is-loading` + `<span class="ds-button__spinner">` | `false` |

Đánh dấu trên màn: `data-ds="button"`.

## States

State tương tác dùng pseudo-class của trình duyệt; class `.is-*` ép state tĩnh cho trang xem thử và state của prototype.

| State | Cách bật | Thay đổi |
|---|---|---|
| Default | mặc định | Màu theo variant |
| Hover | `:hover` · `.is-hover` | State layer `--ds-state-hover-opacity`; filled, tonal thêm `--ds-elevation-1` |
| Focus | `:focus-visible` · `.is-focus` | State layer `--ds-state-focus-opacity` + focus ring |
| Pressed | `:active` · `.is-pressed` | State layer `--ds-state-pressed-opacity` |
| Disabled | `disabled` · `aria-disabled="true"` · `.is-disabled` | Nền `--ds-color-on-surface` × `--ds-state-disabled-container-opacity`, chữ × `--ds-state-disabled-content-opacity`; text, outlined không có nền |
| Loading | `.is-loading` | Nhãn ẩn, spinner giữa nút, không bấm được, kích thước không đổi |

Ánh xạ state nghiệp vụ của nút Đặt đơn (`F001/SCR-05` #13, SRS mục 4.2): `DANG_KIEM_TRA` → Disabled · `SAN_SANG` → Default · `THIEU_THONG_TIN` → Default, nhãn là việc còn thiếu · `KHONG_DAT_DUOC` → Disabled, nhãn là lý do · `DANG_DAT` → Loading.

## Tokens

Component chỉ dùng token `--ds-*`; giá trị do nền gán.

| Phần | filled | tonal | elevated | outlined | text |
|---|---|---|---|---|---|
| Nền | `--ds-color-primary` | `--ds-color-secondary-container` | `--ds-color-surface-container-low` | trong suốt | trong suốt |
| Chữ, icon | `--ds-color-on-primary` | `--ds-color-on-secondary-container` | `--ds-color-primary` | `--ds-color-primary` | `--ds-color-primary` |
| Viền | – | – | – | `--ds-color-outline`, dày `--ds-button-outline-width` | – |
| Bóng | hover `--ds-elevation-1` | hover `--ds-elevation-1` | `--ds-elevation-1`, hover `-2` | – | – |

| Nhóm | Token |
|---|---|
| Kích thước | `--ds-button-height`, `--ds-button-padding-x`, `--ds-button-padding-x-with-icon`, `--ds-button-padding-x-text`, `--ds-button-gap`, `--ds-button-icon-size`, `--ds-size-touch-target` (block) |
| Hình | `--ds-button-radius` |
| Chữ | `--ds-type-label-large`, `--ds-type-label-large-tracking` |
| State | `--ds-state-hover-opacity`, `--ds-state-focus-opacity`, `--ds-state-pressed-opacity`, `--ds-state-disabled-container-opacity`, `--ds-state-disabled-content-opacity`, `--ds-focus-ring-*` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Dùng thẻ `<button>` (hành động) hoặc `<a>` (điều hướng), không dùng `div` | Đọc mã màn |
| Vùng chạm ≥ 48 × 48: nút cao 40 phải có khoảng trống quanh, nút chính dùng `--block` | Đo trên màn |
| Loading có `aria-label` nói việc đang làm ("Đang đặt đơn") và `aria-busy="true"` | Đọc mã màn |
| Disabled cần vẫn đọc được lý do: lý do nằm trong nhãn hoặc ngay cạnh nút | Xem state Disabled của nút Đặt đơn |
| Focus ring thấy rõ khi dùng bàn phím | Tab qua màn |

## Do / Don't

| Do | Don't |
|---|---|
| Nhãn là động từ + danh từ ("Đặt đơn", "Xác nhận huỷ") | Nhãn chung chung ("OK", "Submit") |
| Một nút filled mỗi vùng | Hai nút filled cạnh nhau |
| Loading giữ nguyên kích thước nút | Đổi chiều rộng nút khi loading |
| Nút của dialog, snackbar dùng `text` | Dùng filled trong dialog basic |

## Usage in Product

| Màn | Phần tử | Variant, state |
|---|---|---|
| `F001/SCR-04` | Thêm vào giỏ | `filled` `--block`, disabled khi chưa chọn đủ |
| `F001/SCR-05` | #13 Đặt đơn (trong Bottom action bar) | `filled` `--block`; 5 state ở mục States |
| `F001/SCR-05` | #6, #10 Thêm món · Thử lại · Lưu người nhận | `text` · `tonal` · `filled` `--block` |
| `F001/SCR-06` | #7 Xác nhận địa chỉ | `filled` `--block` |
| `F001/SCR-07` | #10 Huỷ đơn, #11 Cần hỗ trợ · #12 Đánh giá, Đặt lại | `text` · `filled` + `outlined` |
| `F001/SCR-08`, `F001/SCR-09` | #9, #6 Gửi | `filled` `--block`, loading khi gửi |
| `F001/SCR-10` | #4 hành động theo trạng thái đơn | `filled` + `outlined` |
| Dialog, Snackbar mọi màn | Nút hành động | `text` |

## Current Base

Nền hiện tại là Material 3: component Common buttons. Ánh xạ variant, số đo và chỗ lệch: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: state Loading và `--block` là mở rộng của dự án (M3 không định nghĩa loading).

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Chiều cao 40, padding 24/16/12, icon 18 lấy theo hiểu biết về M3 baseline; trang M3 không đọc được bằng công cụ.
- Nút chính cao 48 (`--block`) là quyết định của dự án để đạt vùng chạm, chưa có nguồn M3.
