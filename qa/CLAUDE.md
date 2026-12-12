# qa/: test case và truy vết

QC sở hữu vùng này: test case theo màn, chia theo tính năng (`qa/<ID>/`), và ma trận truy vết (`qa/_generated/`, do script sinh). Nghiệp vụ lấy từ `doc/`; test case không thêm rule SRS không có.

| Làm gì | Đọc | KHÔNG đọc |
|---|---|---|
| Viết test case cho một màn | `../planning/<ID>.md` (state + nguồn), SRS mục 7 của màn | `../sources/`; thư mục tính năng khác |
| Từ một màn hoặc một mã tìm mọi BR/UC/MSG liên quan | `../planning/_generated/code-index/<ID>.md` | Dò tay cả SRS |
| Lấy acceptance criteria | PRD mục 7 | |

- File test case: `qa/<ID>/scr-<NN>-<tên màn tiếng Anh kebab-case>.md`, ví dụ `qa/F001-food-ordering/scr-07-order-tracking.md`. Mỗi case ghi mã nguồn (BR, UC, MSG).
- PRD chỉ nhắc mã BR rải rác; danh sách BR, MSG đầy đủ ở SRS mục 3, 9.
- Viết hoặc sửa test case xong thì chạy `python3 scripts/build-code-index.py` (script quét cả `qa/<ID>/`).
- `qa/_generated/` chưa có; không sửa tay file trong đó.
- Mâu thuẫn tìm được thì ghi vào `../decisions/open-questions/<ID>.md`.
