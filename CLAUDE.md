# 2food: bản đồ cho AI

2food là app khách iOS/Android đặt đồ ăn giao tận nơi, gồm nhiều tính năng; hiện có một tính năng là F001 Đặt ship đồ ăn. Cấp 1 là vùng làm việc, mỗi vùng có role sở hữu; bên trong chia theo feature ID (`F<3 số>-<slug>`). Danh sách tính năng: `planning/features.md` (feature registry).

| Vùng | Ai sở hữu | Dùng khi | Điểm vào |
|---|---|---|---|
| `planning/` | Designer (feature registry: PO, Designer) | Tìm mọi tài liệu, tiến độ của một tính năng; màn nào còn thiếu | `planning/features.md` |
| `context/` | PO | Mọi việc, đọc trước; thuật ngữ, luật mã | `context/product-brief.md`, `context/glossary.md` |
| `doc/` | PO (`doc/po/`), BA (`doc/ba/`) | Cần nghiệp vụ của một tính năng | `doc/CLAUDE.md` |
| `design/` | Designer | Design theo tính năng; design system, UX writing dùng chung | `design/CLAUDE.md` |
| `qa/` | QC | Test case, ma trận truy vết | `qa/CLAUDE.md` |
| (Dev) | Dev | Nhận bàn giao; API, MSG, phi chức năng | `design/features/<ID>/handoff/` (chưa có), SRS mục 8, 9, 10 |
| `scripts/` | chung | Sinh chỉ mục mã | `scripts/README.md` |
| `decisions/` | chung | Trước khi đổi cấu trúc, quy ước; khi vừa chốt quyết định | `decisions/README.md` |
| `sources/<ID>/` | không ai sửa | Chỉ khi đối chiếu bản làm việc với bản gốc | không đọc mặc định |

## Quy tắc

- Truy nguồn: mọi tài liệu của một tính năng mang cùng feature ID trong đường dẫn; tìm bắt đầu từ `planning/features.md`. Làm một tính năng thì không đọc thư mục tính năng khác.
- Từ một mã → mở `planning/_generated/code-index/<ID>.md`. Sửa SRS, PRD, screen inventory thì chạy lại `python3 scripts/build-code-index.py`; không sửa tay `_generated/`.
- Mã cục bộ theo tính năng (mã trần hay kèm tiền tố): luật ở `context/glossary.md` mục Code Rules.
- `context/` chỉ chứa điều đúng cho cả sản phẩm. Bài toán, mục tiêu, phạm vi, persona theo tình huống của một tính năng nằm trong PRD của nó; phần sản phẩm chưa có feature ID thì không tự thiết kế.
- Nghiệp vụ chỉ lấy từ `doc/po/prd/<ID>.md`, `doc/ba/srs/<ID>.md`, không tự bịa. Khi trích, ghi mã.
- Thiếu hoặc mâu thuẫn thì ghi `[THIẾU: …]` / `[MÂU THUẪN: …]` và thêm vào `decisions/open-questions/<ID>.md`, không tự chốt.
- `sources/` là bản gốc, khoá sửa trong `.claude/settings.json`. Không lách bằng lệnh shell.
- Một nội dung một chỗ: không chép sang vùng khác, đặt link có số mục. Thứ dùng chung không lặp theo tính năng.
- Thư mục phải tự chứa: không viết đường dẫn ra ngoài thư mục này.
- Chỉ sửa vùng mà role giao việc sở hữu. Dev chưa có vùng riêng: bàn giao cho Dev nằm trong `design/features/<ID>/handoff/`. Sửa vùng khác thì hỏi trước.
- Thêm tính năng: theo mục "Adding a Feature" trong `README.md`.
- `README.md` viết cho toàn team, không cho một cá nhân, không giả định người đọc biết AI hay lịch sử dự án; CLAUDE.md viết cho AI.
- Trước khi ghi bất kỳ dòng nào: "bỏ dòng này thì phiên sau có làm sai hoặc phải làm lại không?" Không thì không ghi; không ghi lịch sử cân nhắc, phương án đã loại hay diễn biến trao đổi.