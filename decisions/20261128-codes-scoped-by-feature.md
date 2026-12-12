# Mã nghiệp vụ cục bộ theo tính năng

> **Trạng thái:** đã chốt · **Ngày:** 2026-11-28

## Context

Mỗi SRS đánh số SCR, BR, MSG, UC từ 01. Khi có nhiều tính năng, một mã trần ở file dùng chung không cho biết là rule của tính năng nào.

## Decision

- Mã SCR, BR, MSG, UC là cục bộ trong một tính năng, đánh số lại từ 01 ở mỗi tính năng.
- Trong tài liệu của tính năng viết mã trần; ở nơi khác viết kèm số tính năng. Luật chi tiết: `context/glossary.md` mục Code Rules.

## Consequences

- Từ một mã tra ra nơi định nghĩa và nơi nhắc tới qua `planning/_generated/code-index/<ID>.md`, sinh bằng `python3 scripts/build-code-index.py`.
- Script quét mã trần trong file của tính năng, và chỉ mã có tiền tố `<F số>/` trong file dùng chung.
- Thêm tính năng mới thì chạy lại script; dải số mỗi loại phải liền, không hổng.
