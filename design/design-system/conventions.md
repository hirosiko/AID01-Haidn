# Design System Conventions

> **Trạng thái:** đã duyệt 2026-11-28 · **Đọc file này khi** thêm hoặc sửa token, component; đặt tên trong design system; phát hành một version design system cho Dev và AI.

## Glossary

- **Design system:** bộ token và component dùng chung cho mọi tính năng, ở `design/design-system/`.
- **Nền (base):** design system bên ngoài cung cấp giá trị token và chuẩn component; thay được.
- **Token:** một giá trị thiết kế có tên. Có 3 tầng: Primitive, semantic token, component token; token nguồn của nền là lớp nối Primitive với semantic. Cấu trúc và màu gốc: [ds-profile.md](ds-profile.md).
- **Semantic token:** token đặt tên theo vai trò, ví dụ `--ds-color-primary`.
- **Component token:** số đo riêng của một component, ví dụ `--ds-button-height`.
- **Component:** khối UI dùng lại được, có spec, CSS và `examples.html`.
- **Property:** một trục thay đổi của component (`variant`, `size`, `state`…).
- **Variant:** giá trị của property `variant`, chỉ kiểu dáng hoặc mức nhấn mạnh.
- **State:** trạng thái tương tác của component (`default`, `hover`, `disabled`…).
- **Part:** phần con có tên của component, ví dụ `icon`, `label`.
- **Slot:** chỗ trong component nhận nội dung do màn đưa vào.
- **Status:** mức sẵn sàng của một component: `draft`, `beta`, `stable`, `deprecated`.
- **Release:** một version đã phát hành của design system, dạng `MAJOR.MINOR.PATCH`.
- **Breaking change:** thay đổi buộc bên dùng phải sửa (đổi tên, bỏ token, bỏ variant).
- **Manifest:** file máy đọc được liệt kê mọi token và component của một release.

## Overview

Design system là một sản phẩm có version riêng, độc lập với các tính năng. Tài liệu này quy định 3 việc: xây thế nào, đặt tên thế nào, phát hành cho Dev và AI thế nào.

- Một component chỉ có một tên gốc; mọi nơi (repo, CSS, Figma, code) suy ra từ tên đó theo bảng ở mục Component Naming.
- Tên không chứa tên của nền (`md`, `m3`, `material`…), để đổi nền không phải đổi tên.
- Danh sách component nằm ở Component Index trong [README.md](README.md); rule dùng design system theo từng khâu ở [rules-by-stage.md](rules-by-stage.md).

- Design system dựng và review bằng code (`../../decisions/20261212-design-system-in-code.md`). Các cột, dòng ghi tên trên Figma ở dưới chỉ là luật đổi tên khi cần đưa một component sang Figma; không có Library Figma nào phải giữ đồng bộ.

## Build Order

Design system xây theo thứ tự cố định; lớp sau chỉ dùng lớp trước.

| # | Lớp | Sản phẩm | Xong khi |
|---|---|---|---|
| 0 | Primitive, Theme | `tokens/primitive.css` (core), `design/product/theme.css` (sản phẩm) | `check-contrast.py` chạy không lỗi |
| 1 | Nền | `base/<tên-nền>/theme.css` | Mọi semantic token có giá trị ở Light và Dark; màu trỏ về vai màu của Theme |
| 2 | Semantic token | `tokens/tokens.css` | Đủ nhóm: color, type, space, size, radius, elevation, state, motion |
| 3 | Component token | Trong `theme.css` của nền, khai tên ở `tokens/tokens.css` | Component không còn số cứng |
| 4 | Component | `<component>/spec.md`, `<component>/<component>.css` | Đạt mục Definition of Done |
| 5 | Pattern | Ghép nhiều component cho một việc lặp lại (ví dụ form báo lỗi) | `TBD`, chưa có pattern nào |

## Component Lifecycle

Mỗi component đi qua 4 status; status ghi ở dòng đầu `spec.md` và ở Component Index.

| Status | Nghĩa | Được dùng ở |
|---|---|---|
| `draft` | Đang dựng, API còn đổi | Không dùng trên màn |
| `beta` | Đủ spec và CSS, chưa review | Prototype |
| `stable` | Đã review trên trang xem design system | Prototype, handoff |
| `deprecated` | Sẽ bỏ; spec ghi component thay thế và version sẽ gỡ | Không dùng cho màn mới |

Các bước thêm một component:

1. Tra Component Index, rồi nền; cả hai không có mới research (mục Adding a Component trong README).
2. Đặt tên theo mục Component Naming; ghi các tên khác đang dùng trong ngành vào dòng `Aliases` của spec.
3. Viết `spec.md` theo mục Component Spec.
4. Viết CSS chỉ dùng token; thiếu số đo thì thêm component token.
5. Thêm hàng vào Component Index với status `beta`.
6. Dựng `examples.html` đủ variant, state (mục Examples), xuất trang xem design system và review ở đó.
7. Review đạt thì đổi sang `stable` và ghi vào changelog của release kế tiếp.

## Component Naming

Tên gốc của component là một cụm danh từ tiếng Anh, số ít, theo tên phổ biến trong ngành. Mọi tên khác suy ra từ tên gốc.

| Nơi | Quy tắc | Ví dụ: Quantity stepper |
|---|---|---|
| Tên gốc (Component Index, tài liệu) | Chữ thường, viết hoa chữ đầu | `Quantity stepper` |
| Folder, `data-ds` | kebab-case | `quantity-stepper` |
| File | `<folder>/spec.md`, `<folder>/<folder>.css` | `quantity-stepper/quantity-stepper.css` |
| CSS block | `.ds-<folder>` | `.ds-quantity-stepper` |
| Figma component set, tên trong code | PascalCase | `QuantityStepper` |
| Component token | `--ds-<folder>-<thuộc tính>` | `--ds-quantity-stepper-height` |

Quy tắc chọn tên gốc:

- Đặt theo việc component làm, không theo hình dáng, vị trí hay màn dùng: `Banner`, không `YellowBox`, không `CheckoutNotice`.
- Nền có component tương ứng thì dùng tên chung của ngành, không kèm tên nền: `Button`, không `MdButton`.
- Không viết tắt (`btn`, `nav`), không số thứ tự (`Card2`), không tính từ chỉ phiên bản (`NewCard`).
- Component ghép đặt theo vai trò của cả khối: `Bottom action bar`, không `Button group bottom`.
- Một khái niệm một tên; tên khác ghi vào `Aliases`, không tạo component thứ hai.

Cấu trúc tên bên trong một component:

| Thành phần | Quy tắc | CSS | Figma |
|---|---|---|---|
| Property | Tiếng Anh, camelCase, là danh từ | – | `variant`, `size`, `state`, `hasIcon` |
| Variant | Giá trị viết thường; tên theo vai trò hoặc mức nhấn mạnh | `.ds-button--filled` | `variant=filled` |
| Size | `small`, `medium`, `large`; mặc định là `medium` | `.ds-button--small` | `size=small` |
| State | Bộ tên cố định ở bảng dưới | pseudo-class hoặc `.is-<state>` | `state=hover` |
| Boolean | Cờ điều kiện viết tên trần (`disabled`); boolean ẩn hiện một phần dùng tiền tố `has`, `show`; giá trị `true`/`false` | `.ds-button--block` | `block=true` |
| Part | kebab-case, là danh từ | `.ds-button__icon` | layer `icon` |
| Slot | Tên part, kèm loại nội dung nhận | `.ds-card__media` | layer `media` (instance swap) |

Mọi trục thay đổi của một component thuộc đúng một trong 6 loại; một trục chỉ chứa một loại, không ghép giá trị (`selected-hover`).

| Loại trục | Trả lời câu hỏi | Tên | Giá trị (component dùng tập con) | Trong code |
|---|---|---|---|---|
| Tương tác | Người dùng đang làm gì với nó | `state` | `default` · `hover` · `pressed` · `focus` | Không phải prop; pseudo-class hoặc `.is-hover`, `.is-pressed`, `.is-focus` |
| Cờ điều kiện | Sản phẩm bật hay tắt một điều kiện | Mỗi cờ một boolean, tên trần | `disabled` · `loading` · `selected` · `checked` · `active` · `readOnly` | Prop boolean cùng tên; `.is-<cờ>` hoặc thuộc tính HTML |
| Kết quả kiểm tra | Dữ liệu hợp lệ không | `status` | `none` · `error` · `success` · `warning` | Prop; `.is-error`… |
| Tiến trình | Đang ở giai đoạn nào | `phase` | Theo component, ví dụ `complete` · `current` | Prop |
| Nội dung | Ô nhập có giá trị chưa | `filled` | `false` · `true` | Không phải prop, suy ra từ giá trị |
| Trục riêng | Kiểu, cỡ, bố cục của chính component | `variant`, `size`, `lines`, `layout`… | kebab-case; `size` là `small` · `medium` · `large` | Prop cùng tên; `.ds-<component>--<giá trị>` |

- Variant chỉ dành cho thứ đổi hình hoặc đổi cấu trúc. Khác nhau về chữ, icon, ẩn hiện một phần thì dùng text property, instance swap, boolean.
- Tổ hợp không thể xảy ra thì không dựng (`disabled` cùng `hover`); spec ghi ở mục States.
- Thứ tự property trên Figma: trục riêng → `state` → `filled` → `status` → `phase` → cờ điều kiện.

Mỗi component có một main và các element.

| Loại | Là gì | Tên trên Figma | Trong CSS | Section trên Figma |
|---|---|---|---|---|
| Main | Thứ đặt thẳng vào màn, dùng riêng được | Title Case, không tiền tố: `List Item` | `.ds-list-item` | `💠 <tên>` |
| Element | Cấu phần chỉ sống trong main | `--<folder của main> / <Tên>`: `--list-item / Headline` | `.ds-list-item__headline` | `🔒 Base` |

- Phép thử main hay element: tách ra đặt thẳng vào màn được không. Được thì là main.
- Element dùng ở 2 main trở lên thì lên main riêng.
- Danh sách element của từng component: `_generated/components.json` (đọc từ class `__<part>` trong CSS).

- Tên đầy đủ của một thể hiện khi viết trong tài liệu, annotation, test case: `<Component> · <variant> · <size> · <state>`, ví dụ `Button · filled · medium · loading`.
- State nghiệp vụ của tính năng (ví dụ `DANG_DAT`) không thành state của component; spec component ghi bảng ánh xạ sang state ở trên.

## Token Naming

Tên token đọc từ trái sang phải là đi từ chung tới riêng: `--ds-<nhóm>-<vai trò>[-<biến thể>][-<state>]`.

| Tầng | Mẫu | Ví dụ | Ai được dùng |
|---|---|---|---|
| Primitive | `--ds-primitive-<họ>-<bậc>` | `--ds-primitive-orange-700` | Chỉ theme của sản phẩm |
| Theme | `--ds-theme-<vai màu>-<bậc>` | `--ds-theme-brand-700` | Chỉ `theme.css` của nền |
| Token nguồn của nền | Theo nền | `--md-sys-color-primary` | Chỉ trong `base/<tên-nền>/` |
| Semantic token | `--ds-<nhóm>-<vai trò>` | `--ds-color-on-surface`, `--ds-space-4` | Component, màn |
| Component token | `--ds-<component>-<thuộc tính>` | `--ds-button-padding-x` | CSS của component đó |

| Nhóm | Chứa | Cách đặt vai trò |
|---|---|---|
| `color` | Màu | Theo vai trò (`primary`, `surface`, `on-surface`, `error`), không theo sắc (`blue-500`) |
| `type` | Chữ | Theo thang chữ (`title-large`, `body-medium`) |
| `space` | Khoảng cách | Theo bậc (`space-1` … `space-9`) |
| `size` | Kích thước dùng chung | Theo thứ đo (`touch-target`, `safe-area-top`) |
| `radius`, `elevation` | Bo góc, bóng | Theo bậc |
| `state` | Độ mờ của state layer | Theo state (`hover-opacity`) |
| `motion` | Thời lượng, easing | Theo vai trò (`duration-short`) |

- Trên Figma, variable trùng tên token, đổi `-` phân tầng thành `/`: `--ds-color-on-surface` → `color/on-surface`.
- Không đặt tên token theo giá trị (`--ds-color-red`) hay theo nơi dùng (`--ds-color-checkout-button`).
- Bỏ một token: đánh dấu `deprecated` trong `tokens/tokens.css` kèm token thay thế, giữ qua ít nhất 1 release `MINOR`.

## Component Spec

Mọi `spec.md` có cùng bộ mục, cùng thứ tự, để người và AI tra đúng chỗ. Mẫu: [button/spec.md](button/spec.md).

| Mục | Nội dung | Bắt buộc |
|---|---|---|
| Dòng đầu | Một câu mô tả; dòng `- Status: \`<status>\` · Tầng: … · CSS: …`; `Aliases` | Có |
| Glossary | Term dùng trong spec | Có |
| Overview | Dùng khi nào, không dùng khi nào (trỏ component thay thế) | Có |
| Anatomy | Các part và slot, có số thứ tự | Component custom |
| Properties | Bảng property · giá trị · CSS · mặc định | Có |
| States | Bảng trục · giá trị · cách bật · thay đổi, theo 6 loại trục | Có |
| Tokens | Token theo từng part | Có |
| Accessibility | Yêu cầu và cách kiểm | Có |
| Do / Don't | Cặp đúng, sai | Có |
| Usage in Product | Màn nào dùng, variant, state; mã viết kèm tính năng (`F001/SCR-05`) | Có |
| Current Base | Component tương ứng của nền, chỗ lệch | Component lấy từ nền |
| Open Questions | Chỗ chưa chốt | Có khi còn |

## Examples

Mỗi component có `examples.html` cạnh `spec.md`: bản dựng bằng code của mọi variant và state, là nguồn hình duy nhất của component (thay cho bản vẽ). Trang xem design system dựng từ file này và CSS thật của component, không vẽ lại.

```html
<!-- Examples: Button. width: 960. Quy ước: ../conventions.md mục Examples. -->
<section data-row="filled">
  <div data-example="filled/default" data-props="variant=filled state=default"><button class="ds-button ds-button--filled" type="button"><span>Đặt đơn</span></button></div>
  <div data-example="filled/disabled" data-props="variant=filled disabled=true"><button class="ds-button ds-button--filled is-disabled" type="button"><span>Đặt đơn</span></button></div>
</section>
```

| Thành phần | Luật |
|---|---|
| Dòng đầu | Một comment HTML: `Examples: <tên>.`, tuỳ chọn `width: <px>` là bề rộng trang xem (mặc định 860) |
| `<section data-row="<nhãn>">` | Một hàng; nhãn là giá trị của trục chính (thường là `variant`). File chỉ gồm các section này, không có `html`, `head`, `style`, `script`, `link` |
| `<div data-example="<key>">` | Một ví dụ, con trực tiếp của section, bọc đúng một bản dựng. `key` duy nhất trong file, dạng `<hàng>/<tên>`, kebab-case tiếng Anh |
| `data-props` | Giá trị các trục của ví dụ, `tên=giá trị` cách nhau bằng dấu cách, tên và giá trị lấy từ mục Properties, States của spec |
| `style="width:…"` trên `data-example` | Chỉ để đặt bề rộng vùng chứa cho component chiếm hết chiều ngang (thường 360px, bằng bề rộng nội dung màn); không style gì khác |
| `data-stage` trên `data-example` | Cho component định vị theo vùng chứa (dialog, sheet, snackbar): vùng chứa có `position: relative`; kèm `style="width:…;height:…"` |

- Bên trong `data-example` chỉ dùng class `ds-*`, `is-*` và thuộc tính HTML của component; không viết `style`, không thêm class riêng. Hình sai thì sửa CSS của component, không vá trong ví dụ.
- State tương tác dựng bằng class ép tĩnh (`.is-hover`, `.is-focus`, `.is-pressed`), không trông vào chuột.
- Đủ: mọi giá trị của mọi trục trong Properties và States có ít nhất một ví dụ; tổ hợp không hỗ trợ thì không dựng.
- Nội dung là dữ liệu thật của sản phẩm (tên món, giá, địa chỉ tiếng Việt), không lorem ipsum.
- Icon viết thẳng `<svg viewBox="0 0 24 24">` với class phần con của component.

## Definition of Done

Một component đạt `stable` khi cả 8 điều đều đạt.

| # | Tiêu chí | Cách kiểm |
|---|---|---|
| 1 | Tên ở folder, CSS, `data-ds` khớp bảng Component Naming | So chuỗi |
| 2 | `spec.md` đủ mục bắt buộc | Đọc heading |
| 3 | CSS không có giá trị màu, cỡ chữ, bo góc, khoảng cách viết thẳng | grep |
| 4 | Mọi token CSS dùng đã khai trong `tokens/tokens.css` | Script |
| 5 | Mọi variant, state trong bảng Properties, States đều có trong CSS và trong `examples.html`, và ngược lại | So bảng với CSS, với `data-props` |
| 6 | Mọi trục xếp được vào một trong 6 loại trục, đúng tên và giá trị | So chuỗi |
| 7 | Vùng chạm ≥ 48 × 48; tương phản chữ ≥ 4,5:1; có focus ring | Đo, tính |
| 8 | Có hàng trong Component Index, đúng status | Đọc Index |

## Versioning

Design system đánh version riêng, không theo version của tính năng.

| Phần | Tăng khi | Ví dụ |
|---|---|---|
| `MAJOR` | Breaking change: đổi tên, bỏ token, component, variant, property; đổi nền làm đổi cấu trúc component | Đổi `tonal` thành `secondary` |
| `MINOR` | Thêm token, component, variant, state; đánh dấu `deprecated` | Thêm Text field |
| `PATCH` | Sửa giá trị, sửa lỗi, sửa tài liệu, không đổi API | Sửa padding của Chip |

- Version hiện hành và lịch sử ghi ở `CHANGELOG.md` của design system; mỗi release có 4 nhóm: Added, Changed, Deprecated, Removed.
- Breaking change phải có hướng dẫn chuyển: tên cũ → tên mới, và version sẽ gỡ tên cũ.
- Trang xem design system xuất theo cùng số version.
- Mỗi design release của tính năng ghi version design system nó dùng ([handoff-conventions.md](../_shared/handoff-conventions.md) mục Versioning).

## Handoff Package

Một release của design system bàn giao 5 thứ; cả Dev và AI đọc cùng một nguồn.

| Thứ | Đường dẫn | Ai dùng | Nội dung |
|---|---|---|---|
| Token | `tokens/tokens.css`, `base/<tên-nền>/theme.css` | Dev | Tên và giá trị token |
| Token dạng dữ liệu | `_generated/tokens.json` | Dev, AI | Mọi token: tên, giá trị, nhóm, status; theo định dạng Design Tokens (DTCG) |
| Manifest component | `_generated/components.json` | AI, Dev | Mỗi component: tên gốc, folder, tên Figma, status, property và giá trị, state, part, token dùng, đường dẫn spec |
| Spec | `<component>/spec.md` | Dev, QC, AI | Hành vi, accessibility, cách dùng |
| Changelog | `CHANGELOG.md` | Mọi role | Thay đổi theo version, hướng dẫn chuyển |

- `_generated/` do script sinh từ `tokens.css`, Component Index và bảng Properties, States của spec; không sửa tay.
- Bản hình của release là `examples.html` của từng component, dựng bằng CSS thật; Dev lấy số đo từ token.
- Dev không chép giá trị token vào code tính năng; code tham chiếu tên token.

## Rules for AI

AI dùng design system theo đúng thứ tự đọc dưới đây; không đọc hết thư mục.

1. Đọc `_generated/components.json` (chưa có thì Component Index trong README) để biết component nào tồn tại.
2. Chỉ mở `spec.md` của component sắp dùng.
3. Dùng đúng tên trong manifest: class, `data-ds`, property, state. Không tự đặt variant, state, token mới.
4. Cần thứ chưa có thì dừng, ghi vào Open Questions của việc đang làm và đề xuất theo mục Component Lifecycle; không tự thêm vào màn.
5. Không dùng component `draft`, `deprecated`; không đọc `base/` khi chỉ dùng component.
6. Khi mô tả màn, gọi component bằng tên đầy đủ: `<Component> · <variant> · <size> · <state>`.

## Acceptance Criteria

Một release của design system được phát hành khi cả 6 điều đều đạt.

| # | Tiêu chí | Cách kiểm |
|---|---|---|
| 1 | Mọi component trong release đạt Definition of Done theo status của nó | Bảng kiểm từng component |
| 2 | `CHANGELOG.md` có mục cho version, đủ 4 nhóm; mọi breaking change có hướng dẫn chuyển | Đọc changelog |
| 3 | `_generated/tokens.json`, `_generated/components.json` sinh lại sau thay đổi cuối cùng | So thời điểm sinh với commit |
| 4 | Số component, token trong manifest bằng số trong Component Index, `tokens.css` | Đếm |
| 5 | Mọi component trong Index có `examples.html`; trang xem design system xuất không lỗi ở đúng số version | Chạy exporter và lệnh kiểm của trang xem |
| 6 | Script kiểm prototype exit 0 với mọi tính năng đang dùng design system | Chạy script |

## Open Questions

| Vấn đề | Chi tiết | Người quyết |
|---|---|---|
| Script sinh manifest | Chưa có script sinh `_generated/tokens.json`, `_generated/components.json`. `TBD` | Designer |
| Version đầu | Bản hiện tại gọi là `0.1.0` hay chờ đủ Text field và review rồi phát hành `1.0.0`. `TBD` | Designer |
| Tên trong code | Team Dev dùng PascalCase theo tài liệu này hay có quy ước riêng của framework. `TBD` | Dev |
| Tên hiện có lệch quy ước | Cần rà 29 component hiện có theo bảng Component Naming và bộ tên state (ví dụ size `sm`/`md` của Rating, `--small` của Icon button). `TBD` | Designer |
