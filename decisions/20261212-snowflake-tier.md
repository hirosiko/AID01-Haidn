# Tách tầng Snowflake khỏi design system

> **Trạng thái:** đã chốt · **Ngày:** 2026-12-12

## Context

Component gắn nghiệp vụ đặt đồ ăn nằm chung với component base trong design system, nên design system không dùng lại được cho sản phẩm khác và không rõ component nào được sửa theo yêu cầu của một tính năng.

## Decision

Sản phẩm có 5 tầng: token → component base (`design/design-system/`) → component nghiệp vụ (`design/snowflake/`) → screen → flow handoff. Tầng trên chỉ lấy instance từ tầng dưới. Tiêu chí xếp một component vào tầng nào: `design/snowflake/README.md` mục Placement Rules.

## Consequences

- Component mới phải qua Placement Rules trước khi tạo folder.
- Component nghiệp vụ theo cùng quy ước đặt tên, spec, CSS, token của design system; chỉ khác thư mục.
- `scripts/check-prototype.py` nhận `data-ds` có trong Component Index của một trong hai thư mục.
- Yêu cầu riêng của một tính năng sửa component nghiệp vụ; không sửa component base để chiều một màn.
