# Research component: Button cho hành động chính dính đáy

> **Đọc file này khi** spec hoặc dựng Button của dự án, nhất là nút hành động chính dính đáy màn (ví dụ nút Đặt đơn `F001/SCR-05` #13). Nguồn: Mobbin iOS, component.gallery, tài liệu Material 3; lấy ngày 2026-11-28. Ảnh trong `shots/` (4 ảnh Mobbin dùng chung trỏ tới `shots/` của research flow `F001` cart-checkout), gallery ở [index.html](index.html), data ở `data.js`.

## Glossary

- **Button:** phần tử bấm để thực hiện một hành động (gửi, đặt, lưu); khác link là đi tới một trang.
- **Filled button:** button M3 có nền màu đặc, mức nhấn mạnh cao nhất sau FAB.
- **FAB (Floating action button):** button nổi, tròn hoặc bo, cho hành động chính của cả màn.
- **Sticky:** dính cố định ở đáy màn khi nội dung cuộn.
- **Disabled / soft-disabled:** không bấm được; soft-disabled vẫn nhận focus bàn phím, trình đọc màn hình vẫn đọc được.
- **Loading:** đang xử lý sau khi bấm, thường thay nhãn bằng spinner.
- **Token:** biến thiết kế có tên (màu, bo góc, font) mà component tham chiếu.

## Purpose

Button kích hoạt một hành động; nút chính dính đáy dùng cho hành động kết thúc một flow.

- Kích hoạt hành động: gửi form, mở dialog, đặt đơn. Nguồn: UI Playbook, Balsamiq.
- Phân loại theo việc nó làm: primary hoàn tất hành trình ("Save", "Publish"), secondary là lựa chọn thay thế, tertiary cho việc phụ, destructive cho xoá, thoát. Nguồn: Balsamiq.
- Filled button của M3 dành cho hành động quan trọng, kết thúc một flow (Save, Join now, Confirm). Nguồn: Material 3 (material-web).
- Trong 10 màn checkout lấy về, 8 màn có nút chính dính đáy kèm tổng tiền nằm trong hoặc sát nút. App giao đồ ăn: Keeta · [keeta-checkout](shots/keeta-checkout.webp), Subway · [subway-checkout](shots/subway-checkout.webp); thương mại điện tử: Shopee · [shopee-checkout](shots/shopee-checkout.webp). Hai màn còn lại: Wonder là nút disabled nói lý do; Burger King có tổng sát nút nhưng nút không dính đáy.

## Differences

Button dễ nhầm với link, icon button và FAB; dùng sai thì mất hành vi bàn phím hoặc sai mức nhấn mạnh.

| Component | Dùng khi | Nguồn |
|---|---|---|
| Link | Đi tới trang khác; secondary, tertiary có thể chuyển thành link để bớt lựa chọn trên màn | Balsamiq, component.gallery |
| Link button | Trông như button nhưng hành vi là link (component nhận `as="a"` hoặc `href`) | UI Playbook, Material 3 (material-web) |
| Icon button | Button chỉ có icon; bắt buộc có `aria-label` | UI Playbook, component.gallery |
| FAB | Hành động chính của cả màn, nổi trên nội dung; nhấn mạnh hơn Filled button | Material 3 (material-web), Balsamiq |
| Button group | Nhóm nhiều button liên quan | component.gallery |

## Anatomy

Button M3 gồm container, label text và icon tuỳ chọn; nút dính đáy thêm một thanh chứa tổng tiền.

| Phần | Bắt buộc | Ghi chú | Nguồn |
|---|---|---|---|
| Container | Có | Bo tròn mặc định `--md-sys-shape-corner-full`; token `container-color`, `container-shape` | Material 3 (material-web), Open UI |
| Label text | Có (trừ icon button) | Token `label-text-color`, `label-text-font` | Material 3 (material-web), Open UI |
| Leading icon | Không | Slot `icon` | Material 3 (material-web) |
| Trailing icon | Không | Thuộc tính `trailing-icon`; link button không hỗ trợ | Material 3 (material-web) |
| Thanh đáy (custom) | Với nút dính đáy | Nền, padding, chứa tổng tiền và/hoặc phương thức thanh toán cạnh nút | Mobbin: Keeta · [keeta-checkout](shots/keeta-checkout.webp), Blinkit · [blinkit-checkout](shots/blinkit-checkout.webp), Swiggy · [swiggy-payment-01](../../../../features/F001-food-ordering/research/cart-checkout/shots/swiggy-payment-01.webp) |

Bố cục tổng tiền trên thanh đáy thấy trong ảnh:

| Bố cục | App |
|---|---|
| Tổng bên trái, nút bên phải | Keeta · [keeta-checkout](shots/keeta-checkout.webp); Shopee · [shopee-checkout](shots/shopee-checkout.webp) |
| Tổng nằm trong nút | Subway · [subway-checkout](shots/subway-checkout.webp); DoorDash · [doordash-adjust-pin-04](../../../../features/F001-food-ordering/research/cart-checkout/shots/doordash-adjust-pin-04.webp); Blinkit · [blinkit-checkout](shots/blinkit-checkout.webp) |
| Tổng một dòng phía trên, nút full-width bên dưới | foodpanda · [foodpanda-checkout](shots/foodpanda-checkout.webp); TikTok · [tiktok-checkout](shots/tiktok-checkout.webp) |
| Phương thức thanh toán bên trái, nút chứa tổng bên phải | Swiggy · [swiggy-payment-01](../../../../features/F001-food-ordering/research/cart-checkout/shots/swiggy-payment-01.webp); Blinkit · [blinkit-checkout](shots/blinkit-checkout.webp) |

- Burger King · [burger-king-cart-07](../../../../features/F001-food-ordering/research/cart-checkout/shots/burger-king-cart-07.webp): tổng một dòng phía trên, nút Continue full-width, nhưng nút nằm trong nội dung cuộn, không dính đáy.
- Nhóm app: Keeta, Subway, foodpanda, Swiggy, DoorDash, Wonder, Burger King là giao đồ ăn; Blinkit là đi chợ; Shopee, TikTok là thương mại điện tử.

## Variants & States

M3 có 5 kiểu button theo mức nhấn mạnh; state gộp từ nhiều nguồn và chuẩn hoá tên tiếng Anh.

| Variant M3 | Mức nhấn mạnh, khi dùng | Nguồn |
|---|---|---|
| Filled | Cao; hành động chính, kết thúc flow | Material 3 (material-web) |
| Filled tonal | Giữa filled và outlined; ưu tiên thấp hơn nhưng cần nổi, ví dụ "Next" | Material 3 (material-web) |
| Elevated | Filled tonal có bóng; chỉ khi cần tách khỏi nền có hoạ tiết | Material 3 (material-web) |
| Outlined | Trung bình; quan trọng nhưng không phải hành động chính | Material 3 (material-web) |
| Text | Thấp nhất; khi có nhiều lựa chọn | Material 3 (material-web) |

| State | Mô tả | Nguồn |
|---|---|---|
| Enabled | Trạng thái thường, bấm được (Balsamiq gọi Normal) | Balsamiq |
| Hovered | Con trỏ nằm trên nút; chỉ có trên web | UI Playbook, Smashing Magazine |
| Focused | Focus bàn phím hoặc trình đọc màn hình nằm trên nút | UI Playbook, Balsamiq |
| Pressed | Đang bị nhấn (UI Playbook gọi Active, Balsamiq gọi Selected, Smashing gọi tap) | UI Playbook, Balsamiq, Smashing Magazine |
| Disabled | Không bấm được, thường màu xám; mặc định không nhận focus | Balsamiq, UI Playbook, Material 3 (material-web) |
| Soft-disabled | Không bấm được nhưng vẫn nhận focus | Material 3 (material-web) |
| Loading | Đang xử lý bất đồng bộ; spinner trong nút, nút không đổi kích thước | UI Playbook, Open UI (có khái niệm loading) |

- [THIẾU: m3.material.io không đọc được (trang chỉ có khung JS); tên state, kích thước chuẩn của M3 (chiều cao container) chưa đối chiếu trên trang gốc. Material 3 (material-web) không nhắc loading.]
- Ánh xạ sang nút Đặt đơn (`F001/SCR-05` #13, F001 SRS mục 4.2): `DANG_KIEM_TRA` = Disabled + skeleton tổng · `SAN_SANG` = Enabled · `THIEU_THONG_TIN` = Enabled, nhãn đổi thành việc còn thiếu · `KHONG_DAT_DUOC` = Disabled + lý do · `DANG_DAT` = Loading.
- Disabled có lý do trên nhãn: Wonder · [wonder-unavailable](../../../../features/F001-food-ordering/research/cart-checkout/shots/wonder-unavailable.webp) ("Add $0.01 to meet minimum order size").

## Naming

118 ví dụ từ các design system trên component.gallery chủ yếu gọi là "Button"; nhóm tách riêng là icon button và FAB.

| Tên | Số ví dụ | Nguồn |
|---|---|---|
| Button | 84 | component.gallery |
| Icon button (IconButton, Icon Button, ButtonIcon) | 10 | component.gallery |
| Floating action button (FloatButton, IconButtonFloating) | 5 | component.gallery |
| Còn lại 17 tên, mỗi tên 1–2 ví dụ (CloseButton, Copy button, Toggle button, Split button, Action button…) | 19 | component.gallery |

- Cách chia của các design system lớn: Material 3 tách 5 kiểu theo mức nhấn mạnh (filled, filled tonal, elevated, outlined, text); Spectrum tách "Button" (CTA) và "Action button"; Base Web có "Button Timed" (nút có đếm giờ). Nguồn: component.gallery, Material 3 (material-web).
- Gợi ý cho dự án: component tên **Button**, thuộc tính variant theo đúng 5 tên M3; nút dính đáy là pattern **Bottom action bar** (custom) chứa một Filled button, không đặt tên component mới cho từng màn.

## Best Practices

Nhóm theo label, thứ bậc, disabled/loading, kích thước và vị trí.

- **Label**
  - Nói đúng hành động, động từ + danh từ ("Save post", "Place order"); tránh "OK", "Submit". Nguồn: Balsamiq, Smashing Magazine, component.gallery.
  - Ngắn; primary và secondary cạnh nhau dài tương đương (khoảng 2 từ). Nguồn: Balsamiq, UI Playbook.
  - Icon-only phải có `aria-label`; label cụ thể hơn khi cần ("Add a new contact" thay "Add"). Nguồn: UI Playbook, Material 3 (material-web).
- **Thứ bậc**
  - Mỗi vùng một hành động chính có trọng lượng thị giác mạnh nhất; hành động phụ như "Cancel" nhẹ nhất. Nguồn: Smashing Magazine, Balsamiq.
  - Màu primary nhất quán toàn sản phẩm; destructive dùng màu đỏ và nhãn rõ. Nguồn: Balsamiq.
- **Disabled, loading**
  - Disabled khi hành động chưa khả dụng; có thể kèm tooltip giải thích (web). Nguồn: Balsamiq, UI Playbook.
  - Loading hiện spinner nhưng không đổi kích thước nút. Nguồn: UI Playbook.
  - Cần giữ khả năng khám phá thì dùng soft-disabled (vẫn focus được). Nguồn: Material 3 (material-web).
- **Kích thước, vị trí**
  - Vùng chạm tối thiểu 44 px (UI Playbook) hoặc 10 mm × 10 mm (Smashing Magazine), có khoảng cách với phần tử khác.
  - Đặt ở nơi người dùng mong đợi, theo hướng dẫn nền tảng với app native. Nguồn: Smashing Magazine.
  - Dùng phần tử `<button>` gốc, không dựng bằng `div`. Nguồn: UI Playbook, component.gallery.

## Sources

| Nguồn | Link | Ghi chú |
|---|---|---|
| component.gallery — Button | https://component.gallery/components/button/ | 118 ví dụ; 11 ảnh ví dụ tải về `shots/`; cache crawler ở `.cache/component-gallery/` (không đưa lên git) |
| Balsamiq — Button Guidelines | https://balsamiq.com/learn/ui-control-guidelines/buttons/ | Tóm tắt bằng máy |
| UI Playbook — Button | https://uiplaybook.dev/play/button | Tóm tắt bằng máy |
| Open UI — Button | https://open-ui.org/components/button | Chỉ có bảng đối chiếu tên, anatomy |
| Smashing Magazine — A Quick Guide For Designing Better Buttons | https://www.smashingmagazine.com/2016/11/a-quick-guide-for-designing-better-buttons/ | Tóm tắt bằng máy |
| Material 3 (material-web) — Buttons | https://github.com/material-components/material-web/blob/main/docs/components/button.md | Tài liệu component web chính thức của M3 |
| Material Design 3 — Buttons | https://m3.material.io/components/buttons/guidelines | [THIẾU: không đọc được, trang chỉ có khung JS] |
| Mobbin | Link từng màn trong `data.js` | 10 màn iOS |
