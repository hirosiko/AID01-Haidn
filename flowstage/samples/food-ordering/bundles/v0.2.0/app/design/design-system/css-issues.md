# CSS issues: việc còn mở của design system

> **Đọc file này khi** sửa CSS, spec của một component, hoặc đưa prototype về đúng design system. Xong dòng nào thì xoá dòng đó.

## Cần Designer duyệt

Các lựa chọn dưới đã dựng trong CSS, spec và examples; đổi thì sửa ở component tương ứng.

| Component | Đang dựng |
|---|---|
| chip | Selected chỉ có ở `filter`, `suggestion`; input chip là `<span>` chứa nút `__remove` |
| search | `--view` không có state ở cấp container; trailing chỉ là nút xoá, không có avatar |
| dialog | `__icon` có `status` = `error · success · warning`; warning dùng họ màu tertiary như Banner (chưa có token màu warning riêng) |
| list-item | Selected + error: nền theo selected, nội dung theo màu error |
| carousel | State layer nằm dưới ảnh; không có item chỉ nhãn |
| card | Media mặc định 16:9 |
| rating | `readonly` + `sm`: sao 14 |
| badge | Anchor chỉ là icon button |
| empty-state | Nút `filled` khi là lối ra duy nhất của màn |

## Còn thiếu

- empty-state: bộ minh hoạ.
- search: chưa đối chiếu trang gốc của nền (bar cao 56, header view cao 72, màu nền view).
- carousel: tỉ lệ ảnh card `4 / 3` còn viết thẳng trong CSS.

## Prototype lệch design system

| Màn | Lệch |
|---|---|
| SCR-06, SCR-07 | Bản đồ dùng `.map`, `.ot-map` thay cho `ds-map*` |
| SCR-08, SCR-09 | Ảnh đính kèm dùng `.photo-grid` thay cho `ds-photo-upload*`; kết quả gửi báo cáo dùng `.fs-body`, `.fs-ic` thay cho `ds-dialog__result*` |
| SCR-07 | Mốc trạng thái dùng `.ot-stepper` thay cho `ds-progress-stepper*` |
| SCR-01, SCR-03 | Thanh giỏ dùng `.cb-text` thay cho `__count`, `__summary-value`, `__summary-icon` |
| SCR-03 | Tabs thiếu `role="tablist"`, `role="tab"`, `aria-selected` |
| SCR-05, luồng huỷ đơn | Form trong bottom sheet vá khoảng cách bằng `style` |
| Nhiều màn | Skeleton đặt kích thước bằng `style` thay cho `--ds-skeleton-width/height`; snackbar đặt `bottom` bằng `style` thay cho `--ds-snackbar-offset-bottom`; chip dùng "✓" bằng chữ thay cho `__check`; icon stepper dùng class `icon sm` |
| Bộ icon của prototype | Thiếu: chat, gọi, gửi, tim, mũi tên xuống, thùng rác, sao, moped, receipt |
