# README cho team, CLAUDE.md cho AI

> **Trạng thái:** đã chốt · **Ngày:** 2026-11-28

## Context

Thư mục có hai loại người đọc: người trong team (PO, BA, Designer, Dev, QC, người mới vào) và AI agent. Một file viết cho cả hai thì người mới khó tìm chỗ bắt đầu, còn AI phải đọc nhiều chữ không cần cho việc của nó.

## Decision

- `README.md` viết cho toàn team: không viết cho một cá nhân, không giả định người đọc biết AI hay lịch sử dự án. Đối tượng đọc ghi ngay đầu README.
- `CLAUDE.md` viết cho AI agent: ngắn, chỉ là bản đồ và quy tắc AI không tự suy ra được.
- Mỗi vùng có `CLAUDE.md`; vùng nào người cần hướng dẫn riêng thì thêm `README.md` của vùng.

## Consequences

- Sửa README thì giữ đúng đối tượng: viết cho cả team, term lạ giải thích trong Glossary.
- Thứ chỉ AI cần (thứ tự đọc, "KHÔNG đọc") để trong CLAUDE.md, không đưa vào README.
- Hai bản không chép nội dung của nhau; khi cần thì link.
