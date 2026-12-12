# Tách bản làm việc khỏi bản gốc

> **Trạng thái:** đã chốt · **Ngày:** 2026-11-28

## Context

Tài liệu gốc của một tính năng (README, PRD, SRS) đến từ bên ngoài và có thể được bên cung cấp cập nhật, còn PO và BA cần sửa, bổ sung nội dung. Sửa thẳng vào bản gốc thì không còn biết phần nào do team thêm, và không cập nhật được khi bản gốc đổi.

## Decision

- Bản gốc của mỗi tính năng nằm ở `sources/<ID>/` (với F001: `sources/F001-food-ordering/README.md`, `PRD.md`, `SRS.md`), khoá sửa bằng `.claude/settings.json`. Chỉ thay cả file khi bên cung cấp tài liệu gốc cập nhật.
- Bản làm việc nằm theo vùng và tính năng: PO sở hữu `doc/po/prd/<ID>.md`, BA sở hữu `doc/ba/srs/<ID>.md`. Mọi role và AI lấy nghiệp vụ từ đây.
- Nội dung README gốc được tách theo vùng: flow và màn ở `design/features/<ID>/flow.md`, quy ước chung ở `context/glossary.md`.

## Consequences

- So bản làm việc với bản gốc bằng `diff`; mỗi khác biệt phải có quyết định đi kèm.
- AI không đọc `sources/` mặc định, chỉ khi được giao đối chiếu.
- Link nội bộ trong file gốc (`PRD.md`, `SRS.md`, `../README.md`, `docs/…`) trỏ theo cấu trúc cũ của bên giao nên không còn đúng vị trí; không sửa vì bản gốc khoá, bản làm việc đã có link đúng.

## Updating Sources

Khi bên cung cấp gửi bản gốc mới của tính năng `<ID>` (BA làm, PO duyệt PRD):

1. Lưu thay đổi của team: `diff sources/<ID>/SRS.md doc/ba/srs/<ID>.md > /tmp/<ID>-team.diff` (tương tự PRD).
2. Thay file trong `sources/<ID>/` bằng bản mới (người làm, vì AI bị khoá sửa `sources/`).
3. Xem bên cung cấp đổi gì: `git diff -- sources/<ID>/`.
4. Áp thay đổi của bản mới vào bản làm việc, giữ dòng đầu "Đọc file này khi", link chéo và các sửa đã ghi trong `decisions/` (ví dụ `20261128-fix-srs-section-refs-in-working-copy.md`); rồi chạy `python3 scripts/build-code-index.py`.
