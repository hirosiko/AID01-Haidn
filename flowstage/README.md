# Flowstage: xem design system và màn hình của 2food

> **Đọc file này khi** muốn xem design system, màn hình và flow của 2food trên trình duyệt.

Thư mục này là bản chạy được của Flowstage (công cụ xem và review) kèm dữ liệu đã xuất của 2food. Không sửa tay: dữ liệu trong `samples/food-ordering/bundles/` xuất từ `design/` của dự án.

## Run

Cần Node.js 18 trở lên. Chạy tại thư mục gốc của repo:

```bash
node flowstage/src/flowstage/cli.js serve --port 5312 --root flowstage
```

Rồi mở:

| Xem gì | Địa chỉ |
|---|---|
| Design system: token, theme, 30 component của core, item riêng của 2food | `http://localhost:5312/#p=de06&ds=1` |
| Màn hình và flow của F001 Đặt ship đồ ăn | `http://localhost:5312/#p=de06&f=F001` |

## Contents

| Đường dẫn | Chứa |
|---|---|
| `src/flowstage/` | Giao diện và lệnh của Flowstage |
| `src/registry.json` | Danh sách project hiện trong Flowstage |
| `samples/food-ordering/bundles/ds/0.2.0/` | Design system: mỗi card một file, dựng từ CSS thật |
| `samples/food-ordering/bundles/v0.2.0/` | 12 màn, 169 state, 9 flow của F001 |
