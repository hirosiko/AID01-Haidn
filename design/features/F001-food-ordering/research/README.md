# Research: F001-food-ordering

> **Đọc file này khi** cần biết tính năng đã research flow nào, kết luận chính là gì, trước khi thiết kế một màn. Mỗi chủ đề một thư mục: `README.md` (phân tích), `index.html` (gallery ảnh, mở bằng double-click), `data.js`, `shots/`. Research component dùng chung nằm ở `../../../design-system/<component>/research/`.

| Chủ đề | File | Màn liên quan | Kết luận |
|---|---|---|---|
| Khám phá quán & món | [discovery/](discovery/README.md) · [gallery](discovery/index.html) | SCR-01, SCR-02, SCR-03, SCR-04 | Nút thêm nói thiếu nhóm nào, đủ thì hiện giá; nhóm tuỳ chọn ghi quy tắc và đổi tick khi đạt; menu có tabs dính, món đã trong giỏ thành stepper; quán đóng mờ kèm giờ mở; dialog đổi quán và empty state phải có nút nói rõ việc |
| Giỏ hàng & đặt đơn | [cart-checkout/](cart-checkout/README.md) · [gallery](cart-checkout/index.html) | SCR-05, SCR-06 | Nút đáy chứa tổng và nói lý do khi disabled; món hết báo 2 tầng (banner MSG-07 + nhãn dòng); giải thích phí trong bottom sheet, mỗi phí tên + 1–3 câu; không chen upsell trước bảng phí |
| Theo dõi đơn | [order-tracking/](order-tracking/README.md) · [gallery](order-tracking/index.html) | SCR-07 | Tiêu đề một câu theo giai đoạn + giờ dạng khoảng 10 phút có nhãn "đã cập nhật" khi đổi; card tài xế 2 nút Gọi/Nhắn, tin nhắn nhanh dưới ô nhập; ảnh giao trong card Đã giao; không chen quảng cáo, không WhatsApp, không cho sửa địa chỉ sau khi đặt |
| Huỷ, đánh giá & sự cố | [cancel-rate-report/](cancel-rate-report/README.md) · [gallery](cancel-rate-report/index.html) | SCR-07 (#10–#12), SCR-08, SCR-09, SCR-10 | Link huỷ ngay trên màn theo dõi, lý do bắt buộc trước khi huỷ, báo số tiền hoàn cụ thể; nhãn hiện theo số sao, tip trong cùng màn đánh giá; sự cố chọn món bằng stepper ≤ số đã đặt, ảnh bắt buộc, kiểm hạn 2 giờ trước khi mở form |

Kết quả research dẫn ra:

- [component-list-discovery.md](component-list-discovery.md): component dự định build cho SCR-01, SCR-02, SCR-03, SCR-04.
- [component-list-cart-checkout.md](component-list-cart-checkout.md): component dự định build cho SCR-05, SCR-06.
- [component-list-order-tracking.md](component-list-order-tracking.md): component dự định build cho SCR-07.
- [component-list-cancel-rate-report.md](component-list-cancel-rate-report.md): component dự định build cho Bước 4 (huỷ trên SCR-07, SCR-08, SCR-09, SCR-10).
