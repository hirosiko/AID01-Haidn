# Design System

Bộ token và component dùng chung cho mọi tính năng của 2food. Prototype, spec và handoff chỉ dùng tên trung lập ở đây; design system nền (hiện là Material 3) nằm riêng một thư mục và thay được.

## Glossary

| Term | Nghĩa |
|---|---|
| design system nền (base) | Bộ design system bên ngoài cung cấp giá trị token và chuẩn component; hiện là Material 3 (M3). |
| token | Một giá trị thiết kế có tên (màu, chữ, bo góc, khoảng cách…), dùng thay cho số cứng. |
| token `--ds-*` | Token trung lập của dự án; component và prototype chỉ được dùng loại này. |
| Primitive | Tầng giá trị màu thô `--ds-primitive-<họ>-<bậc>` (bảng Tailwind); chỉ theme của sản phẩm được dùng. |
| core | Design system không gắn sản phẩm nào: thư mục này. Phần riêng của sản phẩm nằm ở `design/product/`. |
| token nguồn `--md-*` | Token riêng của M3; chỉ được dùng trong `base/material-3/`. |
| component token | Số đo riêng của một component (ví dụ `--ds-button-height`), nền gán giá trị. |
| component | Khối UI dùng lại được, có spec và CSS, class tiền tố `ds-`. |
| custom | Component nền không có; dự án tự dựng, ghép từ token và component khác. |
| Component Index | Bảng dưới đây: danh sách duy nhất các component được dùng. |
| `data-ds` | Thuộc tính đánh dấu component trên màn: `data-ds="<folder>"`, nhiều component cách nhau dấu cách. |

## Overview

Design system gồm 4 lớp; màn chỉ chạm vào lớp trên cùng. Cấu trúc tầng token, màu gốc, Light / Dark: [ds-profile.md](ds-profile.md). Cách xây, cách đặt tên component và token, cách phát hành cho Dev và AI: [conventions.md](conventions.md).

| Lớp | Đường dẫn | Chứa |
|---|---|---|
| Component | `<component>/` | `spec.md` (vai trò, variant, state, màn dùng) và `<component>.css` (class `ds-*`, chỉ dùng `--ds-*`) |
| Token | `tokens/tokens.css` | Khai tên mọi token `--ds-*` và nạp nền bằng đúng một dòng `@import` |
| Nền | `base/material-3/` | `theme.css` gán giá trị cho mọi `--ds-*` ở Light và Dark (màu qua token nguồn `--md-*`, trỏ về vai màu của theme sản phẩm); `README.md` ghi ánh xạ và nguồn số liệu M3 |
| Primitive | `tokens/primitive.css` | Họ màu × bậc 50–950, bảng Tailwind 22 họ × 11 bậc; chỉ theme của sản phẩm (`design/product/theme.css`) trỏ vào |

- Không viết giá trị màu, cỡ chữ, bo góc trực tiếp trong CSS component hay màn; dùng token.
- Không có chữ `md`, `m3`, `material` trong tên token, class, thuộc tính mà màn và spec prototype dùng.
- Ánh xạ token nguồn `--md-*` → `--ds-*`: đọc thẳng trong `base/material-3/theme.css` (mỗi dòng `--ds-x: var(--md-y)`).
- Đổi màu thương hiệu: đổi họ trong `design/product/theme.css` rồi chạy `python3 scripts/check-contrast.py`; không sửa màu ở nơi khác.
- Một item thuộc core hay thuộc sản phẩm: [layer-rules.md](layer-rules.md).
- Dark: đặt `data-theme="dark"` lên phần tử gốc của màn.

## Component Index

Index này gồm component của core (L2 Components, L3 Patterns): dùng được ở mọi sản phẩm mà không cần biết nghiệp vụ. Item gắn nghiệp vụ của 2food nằm ở [Snowflake](../snowflake/README.md); xếp tầng theo [layer-rules.md](layer-rules.md).

Mỗi component một hàng. Cột "data-m3 hiện tại" là giá trị đang có trong prototype F001, để lượt chuyển sang `data-ds` tra; `–` là prototype chưa gắn.

| Component | Folder (`data-ds`) | Nguồn | Component M3 tương ứng | Variant / state dự án dùng | Màn dùng (F001) | data-m3 hiện tại |
|---|---|---|---|---|---|---|
| Button | `button` | nền | Common buttons | filled, tonal, outlined, text, `--block`; default, hover, focus, pressed, disabled, loading | SCR-04–10, dialog, snackbar | `Button (filled)`, `Button (tonal)`, `Text button` |
| Icon button | `icon-button` | nền | Icon buttons | standard, filled, tonal, outlined, `--small`; toggle | SCR-03–09, top app bar | `Icon button` |
| Card | `card` | nền | Cards | filled, elevated, outlined; interactive | SCR-01, 02, 05, 07–10 | `Card`, `Card (filled)` |
| List item | `list-item` | nền | Lists | one/two/three-line; leading icon/avatar/image/control; trailing text/icon/switch; expandable; error | SCR-02–09 | `List item`, `List item + Radio button`, `List item + Switch` |
| Text field | `text-field` | nền | Text fields | outlined; single, multi; status error; disabled; readOnly; counter | SCR-04–09 | `Text field (outlined)` |
| Search | `search` | nền | Search (bar, view) | bar, view | SCR-01–03, 06 | `Search bar` |
| Chip | `chip` | nền | Chips | assist, filter, input, suggestion; selected | SCR-02, 06–08 | `Filter chip` |
| Checkbox | `checkbox` | nền | Checkbox | checked, indeterminate, error, disabled | SCR-04, 06, 09 | `Checkbox` |
| Radio button | `radio-button` | nền | Radio button | selected, disabled | SCR-04, 05, 07, 09 | trong `List item + Radio button` |
| Switch | `switch` | nền | Switch | selected, disabled | SCR-05 | trong `List item + Switch` |
| Menu | `menu` | nền | Menus | item selected, disabled | SCR-02, 06 | `Menu` |
| Dialog | `dialog` | nền | Dialogs | basic, full-screen | SCR-03–05, 07–09 | `Dialog (basic)` |
| Bottom sheet | `bottom-sheet` | nền | Bottom sheets | modal, full-height | SCR-04, 05, 07–09 | `Bottom sheet (modal)` |
| Snackbar | `snackbar` | nền | Snackbar | một dòng, hai dòng, có action | SCR-03–05, 07, 08 | `Snackbar` |
| Top app bar | `top-app-bar` | nền | Top app bar | small, large; back, đóng; title chạm được | SCR-01, 03, 05–10 | – |
| Tabs | `tabs` | nền | Tabs | primary, scrollable | SCR-03, 10 | – |
| Progress indicator | `progress-indicator` | nền | Progress indicators | linear, circular; determinate, indeterminate | SCR-05, 07 | – |
| Divider | `divider` | nền | Divider | full-width, inset | SCR-05, 07 | – |
| Badge | `badge` | nền | Badges | small, large | SCR-07 | – |
| Carousel | `carousel` | nền | Carousel | item card, item danh mục | SCR-01 | – |
| Banner | `banner` | custom | ghép Card filled + icon + Button text | info, warning, error, success; sticky | SCR-01, 03, 05, 07, 10 | `Card (filled)` (trên `.banner`) |
| Skeleton | `skeleton` | custom | token surface container | line, block, circle, image | SCR-01, 03, 05 | – |
| Empty state | `empty-state` | custom | ghép icon + chữ + Button text | neutral, error, illustration | SCR-01, 02, 10 | – |
| Bottom action bar | `bottom-action-bar` | custom | ghép Button; gần Bottom app bar | default, actions, floating; fixed; reason | SCR-01, 03–10 | – |
| Quantity stepper | `quantity-stepper` | custom | ghép Icon button outlined | default, large; nút xoá ở mức thấp nhất; min/max disabled | SCR-03–05, 09 | – |
| Map | `map` | custom | khung ảnh + ghim + marker | draggable, compact; marker | SCR-06, 07 | – |
| Photo upload | `photo-upload` | custom | ghép Icon button + dáng Card outlined | tuỳ chọn, bắt buộc (error) | SCR-08, 09 | – |
| Progress stepper | `progress-stepper` | custom | icon + nhãn, đường như Progress indicator | complete, current, error | SCR-07 | – |
| Rating | `rating` | custom | ghép Icon button toggle × 5 | md, sm, readonly | SCR-08, 10 | – |
| Tag | `tag` | custom | typescale label + màu container | neutral, info, success, warning, error | SCR-05, 10 | – |

Trạng thái file:

- Mọi hàng đã có `spec.md` và `<folder>.css` trong thư mục của nó; mọi component đang ở status `beta`. Spec của component nền là bản ngắn; spec của component custom là bản đầy đủ.
- Xem cả bộ token, component, Snowflake, flow: [structure/index.html](../_shared/structure/index.html). Dữ liệu máy đọc: `_generated/tokens.json`, `_generated/components.json`.
- Hình của từng component: `<folder>/examples.html` (mọi variant, state, dựng bằng CSS thật); xem trên Flowstage, mục DS của project. Việc còn mở (quyết định thiết kế, prototype lệch design system): [css-issues.md](css-issues.md).
- Việc còn lại: rà lại spec chi tiết của component custom với designer; đối chiếu số đo M3 (các nhãn `[THIẾU]` trong spec).

## Adding a Component

Cần một component thì tra theo thứ tự, dừng ở bước đầu tiên có kết quả.

1. Component Index: đã có thì dùng, không tạo mới. Thiếu variant thì thêm variant vào spec và CSS của component đó.
2. Design system nền (M3): có component tương ứng thì **không research**; viết spec ngắn theo mẫu `button/spec.md` (vai trò, variant, state dự án dùng, chỗ lệch khỏi nền, màn dùng, mục Current Base).
3. Cả hai đều không có: chạy research component (kết quả ở `<component>/research/`), rồi viết spec custom đầy đủ (anatomy, size có số, token, accessibility).

Sau đó, với mọi component mới:

- Tạo `<component>/spec.md` và `<component>/<component>.css`: class `.ds-<component>`, variant `--<variant>`, phần con `__<part>`, state ép `.is-*`; chỉ dùng token `--ds-*`.
- Cần số đo riêng thì thêm component token `--ds-<component>-*` vào `base/material-3/theme.css` (và mọi nền khác), rồi khai tên trong `tokens/tokens.css`.
- Thêm một hàng vào Component Index.

## Using in a Prototype

Màn nạp token rồi CSS của từng component nó dùng; đường dẫn tương đối, mở được bằng `file://`.

```html
<link rel="stylesheet" href="<tương đối tới design/design-system>/tokens/tokens.css">
<link rel="stylesheet" href="<tương đối tới design/design-system>/button/button.css">
```

- Phần tử dùng class `ds-*` và gắn `data-ds="<folder>"`.
- Khung máy của prototype gán `--ds-size-safe-area-top`, `--ds-size-safe-area-bottom` theo thiết bị giả lập.
- Rule bắt buộc theo từng khâu: [rules-by-stage.md](rules-by-stage.md).

## Swapping the Base Design System

Đổi nền chỉ chạm vào `base/` và một dòng trong `tokens/tokens.css`.

1. Tạo `base/<tên-nền>/theme.css` gán giá trị cho **mọi** token `--ds-*` khai trong `tokens/tokens.css` (token nguồn của nền đó, nếu có, chỉ nằm trong thư mục này).
2. Tạo `base/<tên-nền>/README.md`: ánh xạ từng hàng Component Index sang component của nền mới, số đo, nguồn.
3. Sửa dòng `@import` trong `tokens/tokens.css` trỏ sang `base/<tên-nền>/theme.css`.
4. Rà Component Index: component nào nền mới có thì cập nhật cột "Component M3 tương ứng" và mục Current Base trong spec; component nền mới không có thì chuyển thành custom.
5. Mở prototype, kiểm không còn token hiển thị lỗi (token chưa gán giữ giá trị `initial` nên phần tử mất màu, mất kích thước), chạy script kiểm prototype.

Không phải sửa: màn prototype, spec prototype, flow, `data-ds`, class `ds-*`, CSS component (trừ khi nền mới đổi cấu trúc component).
