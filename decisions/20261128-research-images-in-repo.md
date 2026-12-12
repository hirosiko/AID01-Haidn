# Ảnh research lưu trong thư mục dự án

> **Trạng thái:** đã chốt · **Ngày:** 2026-11-28

## Context

Research flow và component dùng ảnh màn hình từ Mobbin và ảnh ví dụ từ component.gallery. Link ảnh Mobbin hết hạn sau khoảng 30 ngày; link ngoài có thể đổi bất kỳ lúc nào. Research chỉ giữ link thì sớm mất dẫn chứng.

## Decision

- Mọi ảnh dùng trong research (Mobbin, component.gallery) được tải về và lưu trong thư mục lượt research: `design/features/<ID>/research/<topic>/shots/` (flow), `design/design-system/<component>/research/<topic>/shots/` (component). Ảnh được đưa lên git.
- Trích nguồn bằng link trang (`mobbin_url` của Mobbin, docs gốc của design system); URL ảnh gốc chỉ để tra lại.
- Ảnh đã có ở lượt research khác thì trỏ tương đối tới ảnh đó, không lưu bản trùng.
- Cache crawler component.gallery ở `.cache/` không đưa lên git (site không có LICENSE); chỉ vài ảnh ví dụ mà lượt research dùng được lưu vào `shots/`.
- Trang xem ảnh dùng chung một template ở `design/_shared/research-viewer/`; mỗi lượt research chỉ có data riêng.

## Consequences

- Research mới làm theo skill `flow-research`, `component-research` trong `.claude/skills/`; kiểm bằng `python3 .claude/skills/_shared/check-research.py --all`.
- Dung lượng repo tăng theo số ảnh (khoảng 100 KB mỗi ảnh Mobbin); lượt research không dùng nữa thì xoá cả thư mục theo mục Removing a Research Run trong `.claude/skills/_shared/research-conventions.md`, sau khi kiểm tra không lượt nào khác đang trỏ tới ảnh của nó.
- Không dùng ảnh research làm tài sản của sản phẩm (ảnh thuộc app khác); chỉ để tham khảo nội bộ.
