# Tổ chức thư mục: vùng → tính năng → khâu

> **Trạng thái:** đã chốt · **Ngày:** 2026-11-28

## Context

PRD, SRS được giao theo tính năng; design của mỗi tính năng đi qua nhiều khâu. Thư mục phải chịu được 10–100 tính năng và từ một tài liệu bất kỳ phải tìm ra mọi tài liệu liên quan.

## Decision

- Cấp 1 là vùng làm việc, mỗi vùng có role sở hữu: `doc/po/`, `doc/ba/`, `design/`, `planning/`, `qa/`.
- Bên trong theo tính năng, mang feature ID `F<3 số>-<slug>` (ổn định, không đổi khi đổi tên hiển thị): `doc/po/prd/<ID>.md`, `doc/ba/srs/<ID>.md`, `design/features/<ID>/`, `planning/<ID>.md` (screen inventory), `qa/<ID>/`, `sources/<ID>/`.
- Trong `design/features/<ID>/`, chia theo khâu đúng thứ tự workflow: `research/` → `flow.md` → `prototype/` → `review/` → `handoff/`.
- Thứ dùng chung cho mọi tính năng để ngoài, không lặp theo tính năng: `design/design-system/` (gồm research component), `design/ux-writing/`, `context/`, `decisions/`, `scripts/`.
- Feature registry duy nhất `planning/features.md`: bảng Documents (từ ID ra mọi tài liệu) và bảng Progress (trạng thái tài liệu và từng khâu). Trạng thái chỉ ghi ở đây; CLAUDE.md chỉ chứa chỉ dẫn cho AI.

## Consequences

- Tìm mọi thứ của một tính năng: bắt đầu từ `planning/features.md`, hoặc tìm theo ID trong đường dẫn.
- Thêm tính năng theo các bước ở mục "Adding a Feature" trong `README.md`.
- AI làm một tính năng thì không đọc thư mục tính năng khác.
