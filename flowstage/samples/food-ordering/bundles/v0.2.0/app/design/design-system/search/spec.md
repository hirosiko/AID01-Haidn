# Search: component spec

Ô tìm kiếm và màn tìm kiếm. Component có sẵn trong design system nền, nên spec này chỉ ghi phần dự án dùng; số đo theo nền hiện tại (mục Current Base).

- Status: `beta` · Tầng: L2 Components · CSS: [search.css](search.css)

## Glossary

| Term | Nghĩa trong tài liệu này |
|---|---|
| bar | Ô tìm dạng viên thuốc nằm trong màn, chạm vào thì mở view. |
| view | Màn tìm phủ toàn vùng chứa: header có ô nhập, phần dưới là gợi ý hoặc kết quả. |
| leading icon | Icon đầu ô: kính lúp ở bar, nút back ở view. |
| trailing | Icon button cuối ô: xoá chữ đã nhập. |

## Overview

Bar là điểm vào, view là nơi nhập và xem kết quả; một luồng tìm dùng cả hai.

| Vai trò | Variant | Ví dụ trong sản phẩm |
|---|---|---|
| Điểm vào tìm kiếm trên màn | `bar` | Ô tìm món, quán ở trang chủ; ô tìm địa chỉ |
| Nhập từ khoá, xem gợi ý và kết quả | `view` | Màn tìm kiếm; tìm trong quán |

- Không dùng khi: lọc một danh sách ngắn đã hiện hết → [Chip](../chip/spec.md) lọc; nhập dữ liệu form → Text field.
- Ô nhập trong view dùng `.ds-search__input` (không phải Text field: không label, không viền).

## Properties

| Property | Giá trị | CSS | Mặc định |
|---|---|---|---|
| `variant` | `bar` · `view` | `.ds-search--bar` · `.ds-search--view` | – (bắt buộc chọn) |
| `leadingIcon` | `icon` · `back` | `icon`: `<svg class="ds-search__icon">` (kính lúp) · `back`: `.ds-icon-button` quay lại | `icon` ở bar, `back` ở view |
| `trailing` | `none` · `clear` | `clear`: `.ds-icon-button` xoá chữ, cuối hàng | `none` |
| `placeholder` | `text` | thuộc tính `placeholder` của `.ds-search__input` | – |
| `disabled` | `true` · `false` (chỉ `bar`) | `disabled` trên input · `.is-disabled` | `false` |

Cấu trúc: bar = `.ds-search--bar > svg + input` (bar chỉ để mở view thì là `<button class="ds-search ds-search--bar">` chứa icon); view = `.ds-search--view > .ds-search__header (nút back + input + nút xoá) + .ds-search__body`. Đánh dấu trên màn: `data-ds="search"`.

## States

Bảng dưới áp cho `variant=bar`. `variant=view` là bề mặt toàn màn, không hỗ trợ hover, pressed, focus ring, disabled ở cấp container; chỉ ô nhập bên trong nhận focus (caret).

| State | Cách bật | Thay đổi |
|---|---|---|
| Default | mặc định | Nền `--ds-color-surface-container-high` |
| Hover | `:hover` · `.is-hover` | State layer `--ds-state-hover-opacity` |
| Focus | `:focus-within` · `.is-focus` | Focus ring |
| Pressed | `:active` · `.is-pressed` | State layer `--ds-state-pressed-opacity` |
| Disabled | `disabled` · `.is-disabled` | Chữ, placeholder, icon × `--ds-state-disabled-content-opacity`; không có state layer |
| Có chữ (bar và view) | input có giá trị | Hiện nút xoá ở trailing, `trailing=clear` (màn tự bật) |

## Tokens

| Phần | Token |
|---|---|
| Nền bar, view | `--ds-color-surface-container-high` |
| Chữ nhập · placeholder, icon | `--ds-color-on-surface` · `--ds-color-on-surface-variant` |
| Đường kẻ dưới header view | `--ds-color-outline`, dày `--ds-divider-thickness` |
| Kích thước | `--ds-search-bar-height`, `--ds-search-view-header-height`, `--ds-size-icon`, `--ds-space-lg` (bar), `--ds-space-xs` (header view) |
| Hình | `--ds-search-bar-radius` |
| State (bar) | `--ds-state-hover-opacity`, `--ds-state-pressed-opacity`, `--ds-state-disabled-content-opacity`; `--ds-focus-ring-width`, `--ds-focus-ring-color`, `--ds-focus-ring-offset` |
| Chuyển động | `--ds-motion-duration-short-2`, `--ds-motion-easing-standard` |
| Chữ | `--ds-type-body-large`, `--ds-type-body-large-tracking` |

## Accessibility

| Yêu cầu | Cách kiểm |
|---|---|
| Input có `type="search"` và `aria-label` (placeholder không thay label) | Đọc mã màn |
| Bar mở view: cả ô là một vùng chạm ≥ 48 cao | Đo trên màn |
| Mở view thì focus vào input; nút back trả focus về bar | Thao tác bằng bàn phím |
| Nút xoá có `aria-label="Xoá"` | Đọc mã màn |

## Do / Don't

| Do | Don't |
|---|---|
| Placeholder nói tìm được gì ("Tìm món, quán") | Placeholder chung chung ("Tìm kiếm…") khi có thể nói rõ |
| Gợi ý gần đây trong view là Chip `assist` hoặc List item | Hiện kết quả ngay trong bar |
| Một bar mỗi màn | Đặt bar cạnh Top app bar có icon tìm cùng chức năng |

## Usage in Product

| Màn | Phần tử | Variant |
|---|---|---|
| `F001/SCR-01` | #2 Ô tìm kiếm (mở `F001/SCR-02`) | `bar` |
| `F001/SCR-02` | #1 Ô tìm | `view` |
| `F001/SCR-03` | #4 Tìm trong quán (mở từ Icon button) | `view` |
| `F001/SCR-06` | #1 Ô tìm địa chỉ | `bar` → `view` |

## Current Base

Nền hiện tại là Material 3: component Search (search bar + search view). Ánh xạ và số đo: [base/material-3/README.md](../base/material-3/README.md) mục Component Mapping.

- Lệch khỏi nền: view luôn full-screen (M3 có thêm kiểu docked cho màn rộng, dự án không dùng).

## Open Questions

- `[THIẾU: chưa đối chiếu trang gốc M3]` Chiều cao bar 56, header view 72, màu nền view `surface-container-high` lấy theo hiểu biết về M3.
