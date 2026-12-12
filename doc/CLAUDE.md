# doc/: bản làm việc của PRD và SRS theo tính năng

PO sở hữu `po/prd/<ID>.md`, BA sở hữu `ba/srs/<ID>.md`. Đây là nguồn nghiệp vụ duy nhất; `../sources/<ID>/` chỉ dùng để đối chiếu.

| Làm gì | Đọc | KHÔNG đọc |
|---|---|---|
| Tìm PRD, SRS của một tính năng | `../planning/features.md` | File của tính năng khác |
| Biết cần mở mục nào | Bảng "Document Map" trong `../README.md` | Cả file PRD, SRS |
| Từ một mã tìm định nghĩa | `../planning/_generated/code-index/<ID>.md` | |
| Đối chiếu với bản gốc | `diff ../sources/<ID>/SRS.md ba/srs/<ID>.md` (tương tự PRD) | |

- AI chỉ sửa PRD, SRS khi role sở hữu yêu cầu. Thấy thiếu hoặc mâu thuẫn thì ghi `[THIẾU: …]` / `[MÂU THUẪN: …]` và thêm vào `../decisions/open-questions/<ID>.md`.
- Mọi thay đổi so với bản gốc phải có một file quyết định trong `../decisions/`. Sửa xong thì chạy `python3 scripts/build-code-index.py`.
