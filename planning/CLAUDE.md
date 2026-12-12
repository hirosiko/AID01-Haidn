# planning/: feature registry và screen inventory

`features.md` là feature registry (PO, Designer cùng cập nhật). Mỗi tính năng có một screen inventory `<ID>.md` do Designer sở hữu. `_generated/` do script sinh.

| Làm gì | Đọc | KHÔNG đọc |
|---|---|---|
| Tìm mọi tài liệu, tiến độ của một tính năng | `features.md` (bảng Documents, Progress) | |
| Biết màn nào còn thiếu, cần state nào | `<ID>.md` | Screen inventory của tính năng khác |
| Từ một mã tìm định nghĩa và nơi nhắc | `_generated/code-index/<ID>.md` | |
| Kiểm tra lại state của một màn | Cột "Nguồn (SRS)" trong `<ID>.md`, rồi đúng mục đó trong SRS | `../sources/` |
| Vừa dựng xong một màn | Tick cột Prototype, thêm link tới `../design/features/<ID>/prototype/` | |

- State trong screen inventory phải có trong SRS và ghi nguồn. Mọi BR, MSG, UC của SRS phải gắn vào một màn hoặc vào mục "Không gắn với màn nào" kèm lý do.
- Xong một khâu thì cập nhật ô tương ứng ở bảng Progress. Sửa xong thì chạy `python3 scripts/build-code-index.py`; danh sách "có định nghĩa nhưng screen inventory không gắn vào màn nào" phải rỗng. Mã chỉ nằm ở Open Issues hoặc dòng `[THIẾU]`/`[MÂU THUẪN]` không tính là đã gắn.
