# Glossary

> **Đọc file này khi** gặp một term hay một mã chưa rõ, hoặc trước khi viết tài liệu, copy, test case. Nguồn quy ước gốc: `sources/F001-food-ordering/README.md` (mục "Quy ước dùng chung").

## Overview

File này là bản làm việc của các quy ước dùng chung cho mọi tính năng: luật mã, tiền, mã đơn và thuật ngữ cấp sản phẩm. Đổi quy ước thì sửa ở đây và ghi quyết định. Dải mã, bộ trạng thái và rule riêng của một tính năng nằm trong SRS của tính năng đó.

## Code Rules

Mỗi tính năng có bộ mã riêng; cùng một mã có thể có ở nhiều tính năng.

| Mã | Là gì | Định nghĩa ở (trong SRS của tính năng) |
|---|---|---|
| `F<3 số>-<slug>` | Feature ID, ổn định, có trong đường dẫn mọi tài liệu của tính năng | `planning/features.md` (feature registry) |
| SCR-NN | Màn hình | Mục 7 (heading `### SCR-NN`) |
| BR-NN | Business rule | Mục 3 (bảng) |
| MSG-NN | Thông báo hiện cho người dùng | Mục 9 (bảng) |
| UC-NN | Use case | Mục 5 (heading `#### UC-NN`) |

- Mã SCR, BR, MSG, UC là cục bộ trong một tính năng, đánh số lại từ 01 ở mỗi tính năng.
- Trong tài liệu của chính tính năng đó (`doc/*/…/<ID>.md`, `planning/<ID>.md`, `design/features/<ID>/`, `qa/<ID>/`): viết **mã trần**, ví dụ `BR-NN`.
- Ở mọi nơi khác (file dùng chung, tính năng khác, `decisions/`, `context/`): viết kèm số tính năng, ví dụ `F001/BR-NN`. Script chỉ mục chỉ nhận mã có tiền tố ở các file này.
- Từ một mã tìm nơi định nghĩa và nơi nhắc: `planning/_generated/code-index/<ID>.md` (sinh bằng `python3 scripts/build-code-index.py`).
- PRD có cách đánh số riêng cho use case, user story (UCn, USn.m), khác UC-NN của SRS.

## Money and Order Code

Quy ước chung cho mọi màn và mọi copy.

- Tiền tệ VND, không có số lẻ; phí làm tròn tới 1.000 ₫.
- Mã đơn: 6 ký tự chữ và số, in hoa, hiện trong chi tiết đơn.
- Giờ giao dự kiến hiện dạng khoảng 10 phút, ví dụ "25–35 phút" hoặc "Giao lúc 12:25–12:35" (`F001/BR-03`, `F001/BR-25`).

## Feature-specific Codes and States

Mỗi tính năng tự định nghĩa dải mã theo bước và các bộ trạng thái; không chép vào đây.

| Tính năng | Dải mã | Bộ trạng thái |
|---|---|---|
| F001-food-ordering | Bảng đầu của `planning/_generated/code-index/F001-food-ordering.md` | SRS mục 4 (4.1 nút Thêm vào giỏ, 4.2 nút Đặt đơn, 4.3 đơn hàng, 4.4 sự cố và hành động theo trạng thái đơn); trạng thái quán `F001/BR-04`, món `F001/BR-08` |

- Một số tên trạng thái trùng giữa các bộ, ví dụ `SAN_SANG` có ở F001 SRS 4.1, 4.2 và 4.4 với nghĩa khác nhau: khi trích luôn ghi rõ bộ (mục 4.x).
- Mâu thuẫn trạng thái đang mở của F001: xem [../decisions/open-questions/F001-food-ordering.md](../decisions/open-questions/F001-food-ordering.md).

## Product Terms

Thuật ngữ cấp sản phẩm, dùng chung cho mọi tính năng.

| Term | Nghĩa |
|---|---|
| Khách | Người đặt đồ ăn qua app khách |
| Quán, tài xế | Bên chuẩn bị và giao đơn; dùng ứng dụng riêng, khách chỉ thấy kết quả họ cập nhật |
| Giỏ 1 quán | Giỏ chỉ chứa món của một quán (`F001/BR-09`) |
| Tạm tính | Tổng tiền món, chưa gồm phí |
| Phí giao, phụ phí, phí dịch vụ, phí đơn nhỏ | Các khoản cộng vào tổng, mỗi khoản có giải thích (`F001/BR-13`, `F001/BR-14`, `F001/BR-21`) |
| Ví liên kết | Ví điện tử có sẵn khách đã liên kết; trừ tiền khi đặt, hoàn tiền vào đây |
| Số trung gian | Số gọi qua tổng đài, không lộ số thật của khách và tài xế |
| Cần hỗ trợ | Nút mở kênh hỗ trợ chung khi không tự xử lý được trong app |
| Bồi hoàn | Số tiền hoàn khi sự cố được duyệt |
| Đặt lại | Thêm món còn bán của đơn cũ vào giỏ với cùng tuỳ chọn |
