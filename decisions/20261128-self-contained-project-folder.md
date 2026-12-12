# Thư mục dự án tự chứa

> **Trạng thái:** đã chốt · **Ngày:** 2026-11-28

## Context

Thư mục được nhiều team và AI agent của họ dùng chung, và có thể được copy sang máy, repo khác. Đường dẫn trỏ ra ngoài sẽ chết khi copy, và AI mở ở đây sẽ thiếu bối cảnh.

## Decision

Mọi thứ dự án cần nằm trong thư mục này: tài liệu, research, luật cho AI (`CLAUDE.md`, `.claude/`), quyết định (`decisions/`). Không file nào trỏ ra ngoài thư mục.

## Consequences

- Copy thư mục đi đâu cũng chạy; mở AI agent ở gốc là đủ bối cảnh.
- Research lưu trong thư mục (flow: `design/features/<ID>/research/`, component: `design/design-system/`), không lưu ở kho chung bên ngoài.
- Skill, luật bổ sung cho AI đặt trong `.claude/` của thư mục này.
