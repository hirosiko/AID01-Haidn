# Token Profile

> **Đọc file này khi** thêm, sửa, audit token; đổi bảng màu của core; thêm vai màu. Đây là nơi duy nhất khai cấu trúc tầng token.

## Glossary

| Term | Nghĩa |
|---|---|
| Primitive | Tầng giá trị thô của core: họ màu × bậc, ví dụ `orange-700`. Không mang nghĩa sử dụng. |
| Theme | Phần của sản phẩm: mỗi vai màu trỏ vào một họ Primitive. |
| vai màu | Nhóm màu core cần sản phẩm chỉ định: `brand`, `secondary`, `accent`, `neutral`, `neutral-variant`, `danger`, `success`, `rating`. |
| Semantic | Tầng đặt tên theo vai trò, ví dụ `--ds-color-primary`; mỗi token trỏ về một bậc của một vai màu. |
| Component token | Số đo riêng của một component, ví dụ `--ds-button-height`. |
| bậc | Vị trí trên thang 50–950 của một họ (50 nhạt nhất, 950 đậm nhất). |
| mode | Một bộ giá trị của cùng tập token; ở đây là Light và Dark. |

## Structure

| Tầng | Thuộc | Nằm ở | Ai được dùng |
|---|---|---|---|
| Primitive | Core | `tokens/primitive.css` | Chỉ theme của sản phẩm |
| Theme | Sản phẩm | `design/product/theme.css` | Chỉ `theme.css` của nền |
| Semantic | Core | `base/<nền>/theme.css` gán, `tokens/tokens.css` khai tên | Component, màn |
| Component token | Core | Như Semantic | CSS của component đó |

- Trục mode: Light / Dark, chỉ ở tầng Semantic.
- Đổi sản phẩm hoặc thương hiệu là đổi file Theme; core không đổi.
- Radius, space, size, elevation, state, motion ghi số thẳng ở Semantic, không có Primitive riêng.
- Typography: token thành phần (`-font`, `-weight`, `-size`, `-line-height`, `-tracking`) gói thành token viết gọn.

## Primitive

Bảng màu Tailwind CSS v3.4.17, chép nguyên giá trị: 22 họ × 11 bậc (50, 100 … 900, 950), thêm `white` và `black`.

- Tên token: `--ds-primitive-<họ>-<bậc>`, ví dụ `--ds-primitive-orange-700`.
- Không sửa giá trị, không thêm họ tự pha. Cần màu ngoài bảng thì ghi Open Questions.

## Light and Dark

Mỗi vai trò trỏ vào hai bậc của cùng một vai màu. Bảng đầy đủ đọc trong `base/material-3/theme.css`; quy luật:

| Vai trò | Light | Dark |
|---|---|---|
| `primary`, `secondary`, `tertiary`, `error`, `success` | bậc 700 | bậc 300 |
| `on-<vai trò>` | `white` | bậc 900 |
| `<vai trò>-container` | bậc 100 | bậc 900 |
| `on-<vai trò>-container` | bậc 900 | bậc 100 |
| `surface` | `neutral-50` | `neutral-950` |
| `surface-container-lowest` … `-highest` | `white`, `100`, `100`, `200`, `200` | `950`, `900`, `900`, `800`, `800` |
| `on-surface` · `on-surface-variant` | `neutral-900` · `neutral-variant-600` | `neutral-200` · `neutral-variant-300` |
| `outline` · `outline-variant` | `neutral-variant-500` · `300` | `neutral-variant-400` · `700` |

- Thang Tailwind thưa hơn thang nền của Material 3 nên 5 lớp `surface-container` chỉ còn 3 mức khác nhau ở mỗi mode.
- Bật Dark: đặt `data-theme="dark"` lên phần tử gốc của màn. Không tự đổi theo hệ điều hành.
- Mọi cặp chữ / nền đi cùng nhau đạt tối thiểu 4.5:1 ở cả hai mode; `scripts/check-contrast.py` kiểm và báo lỗi.

## Naming

- Bộ vai trò màu: `surface` · `on-surface` · `outline` (theo nền hiện tại), không dùng `bg` · `text` · `border`.
- Semantic đặt theo vai trò, không theo sắc; Primitive đặt theo họ và bậc, không theo vai trò.

## Rules

| # | Rule | Kiểm bằng |
|---|---|---|
| R1 | Token Semantic màu trỏ về vai màu của Theme, Theme trỏ về Primitive; không ghi mã màu | `check-contrast.py` báo `[THIẾU]` |
| R2 | Component và màn không dùng `--ds-primitive-*`, `--ds-theme-*` | `check-prototype.py` (token chưa khai trong `tokens/tokens.css`) |
| R3 | Light / Dark chỉ khai ở Semantic; không có token kiểu `primary-dark` | Đọc `theme.css` |
| R4 | Không sửa giá trị trong `tokens/primitive.css` | Dòng đầu file |

## Open Questions

- Core đang nằm trong thư mục dự án 2food và `tokens/tokens.css` còn một dòng `@import` trỏ sang theme của sản phẩm. Khi tách core thành repo riêng: bỏ dòng đó, sản phẩm nạp theme sau `tokens.css`.
- Dark chưa được soát bằng mắt trên màn thật.
