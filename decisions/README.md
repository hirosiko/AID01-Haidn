# Decisions

Mỗi quyết định đã chốt của dự án là một file trong thư mục này. Đọc ở đây trước khi đổi cấu trúc thư mục, quy ước hoặc cách đọc tài liệu.

## Glossary

- **Quyết định:** một lựa chọn đã chốt, ảnh hưởng tới nhiều role hoặc khó hoàn tác.
- **Thay thế (supersede):** quyết định mới làm quyết định cũ hết hiệu lực; file cũ vẫn giữ.
- **Open Question:** vấn đề cần quyết nhưng chưa có ai chốt.

## What Belongs Here

Phép thử cho mọi dòng ghi vào thư mục: "Bỏ dòng này đi thì người hoặc AI ở phiên làm việc sau có làm sai, hoặc phải làm lại, không?" Không thì không ghi.

| Ghi | Không ghi |
|---|---|
| Trạng thái hiện hành | Lịch sử cân nhắc, diễn biến trao đổi |
| Ràng buộc người sau phải theo | Ai nói gì, lúc nào |
| Lý do, nếu nó ngăn người sau làm ngược lại | Việc đã làm xong (git đã lưu) |
| Người và AI phải làm gì khác đi (Consequences) | Trạng thái tạm thời, lý do cá nhân |
| | Phương án đã cân nhắc hay đã loại |

- Đánh giá phương án do team làm bên ngoài trước khi thêm quyết định; file quyết định chỉ ghi kết quả.

## How to Write

Mỗi quyết định một file.

- Tên file: `YYYYMMDD-<slug>.md`, ngày chốt + slug tiếng Anh kebab-case.
- Dòng đầu: `> **Trạng thái:** đã chốt · **Ngày:** YYYY-MM-DD`; nếu thay quyết định khác thì thêm `· **Thay:** <tên file cũ>`.
- Ba mục bắt buộc: **Context** (ngắn, vấn đề cần giải), **Decision** (trạng thái hiện hành), **Consequences** (người và AI phải làm gì khác đi).
- Quyết định đã từng có hiệu lực với team thì không xoá: đổi ý thì viết file mới ghi rõ thay file nào, và đổi dòng trạng thái file cũ thành `đã thay bởi <tên file mới>` (chỉ sửa dòng này).
- Quyết định bị thay trước khi team kịp dùng thì sửa thẳng hoặc xoá, chỉ giữ một file mô tả trạng thái hiện hành.
- Thêm hoặc sửa dòng tương ứng trong bảng Index.

## Index

| Ngày | Quyết định | Trạng thái |
|---|---|---|
| 2026-11-28 | [Thư mục dự án tự chứa](20261128-self-contained-project-folder.md) | đã chốt |
| 2026-11-28 | [Tách bản làm việc khỏi bản gốc](20261128-working-copy-vs-sources.md) | đã chốt |
| 2026-11-28 | [Tham chiếu mục 4.x trong SRS bản làm việc đã sửa đúng số](20261128-fix-srs-section-refs-in-working-copy.md) | đã chốt |
| 2026-11-28 | [Tổ chức thư mục: vùng → tính năng → khâu](20261128-organize-by-role-feature-stage.md) | đã chốt |
| 2026-11-28 | [README cho team, CLAUDE.md cho AI](20261128-readme-for-team-claude-md-for-ai.md) | đã chốt |
| 2026-11-28 | [Design system nền: Material Design 3](20261128-design-system-material-3.md) | đã chốt |
| 2026-11-28 | [Prototype dựng trên design system, nền thay được](20261128-prototype-built-on-design-system.md) | đã chốt |
| 2026-11-28 | [Mã nghiệp vụ cục bộ theo tính năng](20261128-codes-scoped-by-feature.md) | đã chốt |
| 2026-11-28 | [Ảnh research lưu trong thư mục dự án](20261128-research-images-in-repo.md) | đã chốt |
| 2026-11-28 | [Đặt tên tooling: `<khâu> OS`, phần bên trong theo vai trò](20261128-tooling-naming.md) | đã chốt |
| 2026-11-28 | [Giao diện tooling dùng OS UI, theo shadcn/ui](20261128-os-ui-shadcn.md) | đã chốt |
| 2026-11-28 | [Xếp màn theo wireflow của use case](20261128-wireflow-by-use-case.md) | đã chốt |
| 2026-12-12 | [Token ba tầng, có Primitive và Light / Dark](20261212-token-tiers-primitive-light-dark.md) | đã chốt |
| 2026-12-12 | [Tách tầng Snowflake khỏi design system](20261212-snowflake-tier.md) | đã chốt |
| 2026-12-12 | [Design system dựng và review bằng code, không dựng trên Figma](20261212-design-system-in-code.md) | đã chốt |
| 2026-12-12 | [Design system là core, 2food là sản phẩm dùng core](20261212-core-design-system-and-product-theme.md) | đã chốt |

## Open Questions

Vấn đề chưa chốt; ai chốt thì viết file quyết định mới và xoá dòng ở chỗ ghi câu hỏi. Mỗi câu hỏi chỉ ghi đầy đủ ở một nơi; file khác chỉ trỏ về.

- Câu hỏi của một tính năng: `open-questions/<ID>.md` (mã viết kèm tính năng, ví dụ `F001/BR-NN`). Hiện có: [F001-food-ordering](open-questions/F001-food-ordering.md).
- Câu hỏi cấp sản phẩm: bảng dưới.

| Vấn đề | Chi tiết | Người quyết |
|---|---|---|
| Thông tin cấp sản phẩm | [THIẾU: tầm nhìn, chỉ số cấp sản phẩm, roadmap tính năng sau F001; tài liệu của đăng nhập, ví liên kết, kênh hỗ trợ chung. Hiện `context/product-brief.md` chỉ ghi điều suy ra được từ tài liệu F001.] | PO |
| Dữ liệu persona | [THIẾU: chưa có dữ liệu research (tuổi, tần suất đặt, thiết bị, mức chi) để dựng persona đầy đủ trong `context/persona.md`.] | PO |
