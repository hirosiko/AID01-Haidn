# Tham chiếu mục 4.x trong F001 SRS bản làm việc đã sửa đúng số

> **Trạng thái:** đã chốt · **Ngày:** 2026-11-28

## Context

SRS gốc gộp 4 bước vào một file nhưng nhiều chỗ vẫn trỏ "mục 4.x" theo số của từng bước, ví dụ F001/SCR-05 ghi "Mục 4.1" trong khi nội dung ở 4.2. Đọc theo số ghi trong bản gốc sẽ mở nhầm bảng state.

## Decision

Trong bản làm việc `doc/ba/srs/F001-food-ordering.md`, các tham chiếu mục 4.x đã được sửa đúng số; chỉ đổi con số, không đổi chữ khác. Bản gốc `sources/F001-food-ordering/SRS.md` giữ nguyên. Các dòng đã đổi (số dòng theo `sources/F001-food-ordering/SRS.md`):

| Dòng | Chỗ | Bản gốc | Bản làm việc |
|---|---|---|---|
| 78 | F001/BR-23 | theo mục 4.2 | theo mục 4.3 |
| 673 | Mục 6, dòng "Chi tiết đơn ở F001/SCR-10" | theo mục 4.2 | theo mục 4.4 |
| 741 | F001/SCR-05 #13 Nút Đặt đơn | Mục 4.1 | Mục 4.2 |
| 760 | F001/SCR-07 #1 Trạng thái | Theo mục 4.2 | Theo mục 4.3 |
| 806 | F001/SCR-10 #3 Chi tiết | trạng thái 4.1 | trạng thái 4.4 |
| 807 | F001/SCR-10 #4 Hành động | Theo mục 4.2 | Theo mục 4.4 |
| 948 | API \[OrderDetail\] | (mục 4.2) | (mục 4.4) |

## Consequences

- Đọc SRS bản làm việc theo đúng số mục ghi trong đó; không quy đổi.
- `diff` giữa bản gốc và bản làm việc sẽ hiện 7 dòng này; đó là thay đổi có chủ đích, không hoàn tác.
- Bên cung cấp tài liệu gốc gửi SRS mới thì BA áp lại bảng trên lên bản mới (quy trình ở `20261128-working-copy-vs-sources.md` mục Updating Sources).
- `sources/F001-food-ordering/README.md` ghi "Bước 3 mục 4.2", nghĩa là SRS 4.3; README gốc không sửa.
